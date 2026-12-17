using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.Net;
using System.Net.Sockets;
using System.Text;
using System.Threading;
using System.Windows.Forms;

sealed class LocalStudio : IDisposable {
    readonly string root;
    readonly TcpListener listener;
    readonly Thread worker;
    volatile bool closing;
    public readonly string Address;
    public LocalStudio(string folder) {
        root=Path.GetFullPath(folder).TrimEnd(Path.DirectorySeparatorChar)+Path.DirectorySeparatorChar;
        if(!File.Exists(Path.Combine(root,"index.html"))) throw new FileNotFoundException("web 폴더와 작품실 실행기를 같은 위치에 두세요.");
        listener=new TcpListener(IPAddress.Loopback,0);listener.Start(12);
        Address="http://127.0.0.1:"+((IPEndPoint)listener.LocalEndpoint).Port+"/";
        worker=new Thread(Accept);worker.IsBackground=true;worker.Start();
    }
    void Accept() {
        while(!closing) {
            try {TcpClient client=listener.AcceptTcpClient();ThreadPool.QueueUserWorkItem(_=>Serve(client));}
            catch(SocketException){if(closing)return;}
            catch(ObjectDisposedException){return;}
        }
    }
    static void Headers(Stream stream,string status,string type,long length){
        byte[] buffer=Encoding.ASCII.GetBytes("HTTP/1.1 "+status+"\r\nContent-Type: "+type+"\r\nContent-Length: "+length+
            "\r\nX-Content-Type-Options: nosniff\r\nConnection: close\r\n\r\n");
        stream.Write(buffer,0,buffer.Length);
    }
    static string Mime(string ext){
        switch(ext.ToLowerInvariant()){
            case ".html":return "text/html; charset=utf-8";
            case ".mjs":case ".js":return "text/javascript; charset=utf-8";
            case ".css":return "text/css; charset=utf-8";
            case ".jpg":return "image/jpeg";case ".png":return "image/png";case ".json":return "application/json";
            case ".wav":return "audio/wav"; case ".svg":return "image/svg+xml";
            default:return null;
        }
    }
    void Serve(TcpClient client){
        using(client){try{
            client.ReceiveTimeout=4000;client.SendTimeout=8000;
            using(NetworkStream stream=client.GetStream()){
                byte[] header=new byte[8192];int used=0;bool complete=false;
                while(used<header.Length){
                    int v=stream.ReadByte();if(v<0)return;header[used++]=(byte)v;
                    if(used>=4 && header[used-4]==13 && header[used-3]==10 && header[used-2]==13 && v==10){complete=true;break;}
                }
                if(!complete){Headers(stream,"400 Bad Request","text/plain",0);return;}
                string input=Encoding.ASCII.GetString(header,0,used);
                string[] lines=input.Split(new[]{"\r\n"},StringSplitOptions.None);
                string[] first=lines[0].Split(' ');
                if(first.Length!=3 || (first[0]!="GET" && first[0]!="HEAD") || !first[1].StartsWith("/")){Headers(stream,"400 Bad Request","text/plain",0);return;}
                string rel=Uri.UnescapeDataString(first[1].Split('?')[0]).TrimStart('/');
                if(rel.Length==0 || rel.EndsWith("/"))rel+="index.html";
                string file=Path.GetFullPath(Path.Combine(root,rel.Replace('/',Path.DirectorySeparatorChar)));
                string mime=Mime(Path.GetExtension(file));
                if(!file.StartsWith(root,StringComparison.OrdinalIgnoreCase) || mime==null || !File.Exists(file)){Headers(stream,"404 Not Found","text/plain",0);return;}
                using(FileStream fs=File.OpenRead(file)){Headers(stream,"200 OK",mime,fs.Length);if(first[0]=="GET")fs.CopyTo(stream);}
            }
        }catch(IOException){}catch(ArgumentException){}catch(UnauthorizedAccessException){}catch(NotSupportedException){}}
    }
    public void Dispose(){closing=true;listener.Stop();}
}

static class Studio {
    static readonly string Folder=AppDomain.CurrentDomain.BaseDirectory;
    static void Open(string target,string args=""){
        try{
            bool local=Path.IsPathRooted(target);
            if(local && !File.Exists(target)){MessageBox.Show("실행 파일이 없습니다. 통합 ZIP을 한 폴더에 모두 풀고 다시 여세요.","VR 작품실");return;}
            Process.Start(new ProcessStartInfo(target,args){UseShellExecute=true,WorkingDirectory=local?Path.GetDirectoryName(target):Folder});
        }
        catch(Exception ex){MessageBox.Show(ex.Message,"작품을 열 수 없습니다");}
    }
    [STAThread] static void Main(string[] args){
        Application.EnableVisualStyles();
        try {
            using(LocalStudio server=new LocalStudio(Path.Combine(Folder,"web"))){
                if(Array.IndexOf(args,"--serve")>=0){Console.WriteLine(server.Address);Console.Out.Flush();Console.ReadLine();return;}
                using(Form window=new Form()){
                    window.Text="VR 작품실";
                    window.AutoScaleMode=AutoScaleMode.None;
                    window.ClientSize=new Size(744,514);
                    window.BackColor=Color.FromArgb(247,248,247);
                    window.ForeColor=Color.FromArgb(19,37,49);
                    window.Font=new Font("Malgun Gothic",11);
                    window.StartPosition=FormStartPosition.CenterScreen;
                    window.FormBorderStyle=FormBorderStyle.FixedSingle;
                    window.MaximizeBox=false;
                    window.Controls.Add(new Label{Text="VR 안전 점검실",Font=new Font("Malgun Gothic",18,FontStyle.Bold),AutoSize=true,Location=new Point(22,17)});
                    window.Controls.Add(new Label{Text="Windows    /    UE 5.9",AutoSize=true,Location=new Point(540,28)});
                    string[,] works={
                        {"기본판  2/2","키보드","inspection"},
                        {"공조 표시등  3/3","키보드","airlamp"},
                        {"PC VR 연결 확인","헤드셋","link"},
                        {"시선 측정실","1~4단계","starter"},
                        {"달의 기록관","전시·채록","gallery"},
                        {"궤도 정비소","광학 장비 조립","repair"},
                        {"비 오는 밤의 소리극장","공간음향 공연","sound"},
                        {"해협 우편선","물때와 항해","post"},
                        {"웹 VR 시작 안내","입장·프레임 확인","guide"}
                    };
                    for(int i=0;i<works.GetLength(0);++i){
                        string id=works[i,2];
                        bool pc=i<3;
                        int y=pc ? 67 : (i<6 ? 256 : 354);
                        Button b=new Button {Text=works[i,0]+"\n"+works[i,1],Location=new Point(24+(i%3)*235,y),
                            Size=new Size(225,86),FlatStyle=FlatStyle.Flat,Font=new Font("Malgun Gothic",11,FontStyle.Bold),
                            BackColor=pc?Color.FromArgb(29,58,70):Color.White,
                            ForeColor=pc?Color.White:window.ForeColor};
                        b.FlatAppearance.BorderColor=pc?b.BackColor:Color.FromArgb(132,151,157);
                        b.FlatAppearance.MouseOverBackColor=pc?Color.FromArgb(35,81,88):Color.FromArgb(224,241,239);
                        b.Click+=(sender,e)=>{
                            if(id=="link"){Open(Path.Combine(Folder,"VR연결확인.exe"));return;}
                            if(id=="inspection" || id=="airlamp"){
                                if(Process.GetProcessesByName("Inspection").Length!=0){
                                    MessageBox.Show("열려 있는 점검실 창을 닫고 다시 실행하세요.","VR 안전 점검실");return;
                                }
                                string path=id=="airlamp"?@"native\AirLamp\Windows\Inspection.exe":@"native\Windows\Inspection.exe";
                                Open(Path.Combine(Folder,path),"-DesktopInspection -nohmd -d3d11 -Windowed -ResX=1280 -ResY=800");return;
                            }
                            Open(server.Address+(id=="starter"?"starter/?step=1":id=="guide"?"start.html":"?project="+id));
                        };
                        window.Controls.Add(b);
                    }
                    window.Controls.Add(new Label{Text="키보드로 실습할 때는 숫자로 겨누고 Enter로 확인하세요.",AutoSize=true,Location=new Point(23,163)});
                    window.Controls.Add(new Label{Text="브라우저 작품실",Font=new Font("Malgun Gothic",18,FontStyle.Bold),AutoSize=true,Location=new Point(22,205)});
                    window.Controls.Add(new Label{Text="웹 작품을 사용하는 동안 이 창을 열어 두세요. 헤드셋에서는 웹 VR 시작 안내를 참고하세요.",AutoSize=true,Location=new Point(23,460)});
                    Application.Run(window);
                }
            }
        }catch(Exception ex){MessageBox.Show(ex.Message,"VR 작품실");}
    }
}
