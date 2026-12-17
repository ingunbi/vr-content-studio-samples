using System;
using System.Drawing;
using System.Diagnostics;
using System.IO;
using System.Threading;
using System.Runtime.InteropServices;
using System.Windows.Forms;
using System.ComponentModel;
using System.Reflection;

[assembly: AssemblyTitle("PC VR 연결 확인")]
[assembly: AssemblyDescription("VR 가상현실 콘텐츠 제작 | 점검실 OpenXR 연결 확인")]
[assembly: AssemblyVersion("1.0.0.0")]

internal static class Inspection {
    internal const string Loader = @"Engine\Binaries\ThirdParty\OpenXR\win64\openxr_loader.dll";
    internal static readonly string[] Required = {
        "Inspection.exe", Loader, @"Inspection\Binaries\Win64\Inspection.exe",
        @"Inspection\Content\Paks\Inspection-Windows.pak",
        @"Inspection\Content\Paks\Inspection-Windows.ucas",
        @"Inspection\Content\Paks\Inspection-Windows.utoc",
        @"Inspection\Content\Paks\global.ucas", @"Inspection\Content\Paks\global.utoc"
    };

    internal static string Folder(bool air) {
        return Path.Combine(AppDomain.CurrentDomain.BaseDirectory, air ? @"native\AirLamp\Windows" : @"native\Windows");
    }

    internal static bool Busy() {
        Process[] processes=Process.GetProcessesByName("Inspection");
        foreach (Process process in processes) process.Dispose();
        return processes.Length!=0;
    }

    internal static ProcessStartInfo StartInfo(bool air, bool measure) {
        string dir=Folder(air);
        return new ProcessStartInfo(Path.Combine(dir,"Inspection.exe"),
            "-vr -d3d11" + (measure ? " -ExecCmds=\"defer csvprofile frames=720\"" : "")) {
            WorkingDirectory=dir, UseShellExecute=false
        };
    }
}

// OpenXR 1.0 ABI, Windows x64. No session, tracking, graphics device or network access.
internal static class XrCheck {
    [StructLayout(LayoutKind.Sequential, CharSet=CharSet.Ansi)]
    struct AppInfo {
        [MarshalAs(UnmanagedType.ByValTStr, SizeConst=128)] public string name;
        public uint version;
        [MarshalAs(UnmanagedType.ByValTStr, SizeConst=128)] public string engine;
        public uint engineVersion;
        public ulong apiVersion;
    }
    [StructLayout(LayoutKind.Sequential)]
    struct CreateInfo {
        public int type;
        public IntPtr next;
        public ulong flags;
        public AppInfo app;
        public uint layerCount;
        public IntPtr layers;
        public uint extensionCount;
        public IntPtr extensions;
    }
    [StructLayout(LayoutKind.Sequential)]
    struct SystemInfo {
        public int type;
        public IntPtr next;
        public int formFactor;
    }

    [DllImport("kernel32.dll", CharSet=CharSet.Unicode, SetLastError=true)]
    static extern IntPtr LoadLibraryEx(string file, IntPtr reserved, uint flags);
    [DllImport("kernel32.dll", ExactSpelling=true, CharSet=CharSet.Ansi)]
    static extern IntPtr GetProcAddress(IntPtr library, string name);
    [DllImport("kernel32.dll")]
    static extern bool FreeLibrary(IntPtr library);

    delegate int Create(ref CreateInfo setup, out IntPtr instance);
    delegate int GetSystem(IntPtr instance, ref SystemInfo options, out ulong systemId);
    delegate int Destroy(IntPtr instance);

    static Delegate Export(IntPtr lib,string name,Type type) {
        IntPtr address=GetProcAddress(lib,name);
        if(address==IntPtr.Zero) throw new EntryPointNotFoundException();
        return Marshal.GetDelegateForFunctionPointer(address,type);
    }

    internal static int Check(string directory, out string stage) {
        stage="OpenXR";
        // Absolute packaged path plus its own folder and the system DLL directory.
        IntPtr lib=LoadLibraryEx(Path.Combine(directory,Inspection.Loader),IntPtr.Zero,0x100|0x800);
        if(lib==IntPtr.Zero) throw new DllNotFoundException();
        try {
            Create create=(Create)Export(lib,"xrCreateInstance",typeof(Create));
            GetSystem select=(GetSystem)Export(lib,"xrGetSystem",typeof(GetSystem));
            Destroy destroy=(Destroy)Export(lib,"xrDestroyInstance",typeof(Destroy));
            var setup=new CreateInfo {
                type=3, app=new AppInfo{name="VR Book Link Check",engine="",version=1,apiVersion=1UL<<48}
            };
            IntPtr instance;
            stage="xrCreateInstance";
            int result=create(ref setup,out instance);
            if(result!=0) return result;
            try {
                var options=new SystemInfo {type=4,formFactor=1};
                ulong system;
                stage="xrGetSystem";
                return select(instance,ref options,out system);
            } finally { destroy(instance); }
        } finally { FreeLibrary(lib); }
    }
}

internal sealed class LinkWindow : Form {
    readonly Color ink=Color.FromArgb(23,35,46), accent=Color.FromArgb(18,74,85);
    readonly RadioButton basic;
    internal readonly RadioButton air;
    readonly Button retry,run,measure;
    readonly Panel panel,variants;
    bool closing;
    readonly Label title,detail,code;
    internal bool Pending {get; private set;}
    internal bool Ready {get {return run.Enabled && measure.Enabled;}}
    internal string Status {get {return title.Text+" | "+code.Text;}}
    internal string Help {get {return detail.Text;}}

    T Add<T>(Control container, string text, int x, int y, int w, int h,int px, bool bold) where T:Control,new() {
        var control=new T{Text=text,AutoSize=false, Bounds=new Rectangle(x,y,w,h),
            Font=new Font("Malgun Gothic",px,bold?FontStyle.Bold:FontStyle.Regular,GraphicsUnit.Pixel),
            ForeColor=ink};
        if(control is Label) ((Label)(Control)control).TextAlign=ContentAlignment.MiddleLeft;
        container.Controls.Add(control);
        return control;
    }
    Button ActionButton(string label,int x,int w) {
        var b=Add<Button>(this,label,x,379,w,58,21,true);
        b.FlatStyle=FlatStyle.Flat;
        b.FlatAppearance.BorderColor=accent;
        b.FlatAppearance.BorderSize=1;
        return b;
    }
    internal LinkWindow() {
        Text="PC VR 연결 확인";
        FormBorderStyle=FormBorderStyle.FixedSingle;
        AutoScaleMode=AutoScaleMode.None;
        MaximizeBox=false;
        StartPosition=FormStartPosition.CenterScreen;
        BackColor=Color.White;
        ClientSize=new Size(838,535);
        Add<Label>(this,"PC VR 연결 확인",34,16,480,53,33,true);
        var heading=Add<Label>(this,"VR 안전 점검실    /    UE 5.9",512,20,292,47,18,true);
        heading.ForeColor=accent;heading.TextAlign=ContentAlignment.MiddleRight;
        variants=Add<Panel>(this,"",34,79,770,48,18,false);
        basic=Add<RadioButton>(variants,"기본판 2/2",2,0,172,48,22,true);
        air=Add<RadioButton>(variants,"공조 표시등 3/3",191,0,288,48,22,true);
        basic.Checked=true;
        panel=Add<Panel>(this,"",34,142,770,218,18,false);
        panel.BackColor=Color.FromArgb(240,244,246);
        title=Add<Label>(panel,"",22,13,466,49,29,true);
        code=Add<Label>(panel,"",471,13,273,49,19,true);
        code.TextAlign=ContentAlignment.MiddleRight;
        detail=Add<Label>(panel,"",24,65,729,138,21,false);
        retry=ActionButton("다시 확인",34,196);
        run=ActionButton("VR 실습 시작",244,257);
        measure=ActionButton("720프레임 측정",515,289);
        Add<Label>(this,"측정 파일은 선택한 판의 Inspection/Saved/Profiling/CSV에 저장됩니다.\n엔진의 프레임 시간과 헤드셋에 표시되는 속도는 다를 수 있습니다.",35,451,777,63,18,false);
        basic.CheckedChanged+=delegate {if(basic.Checked) Check(null);};
        air.CheckedChanged+=delegate {if(air.Checked) Check(null);};
        retry.Click+=delegate { Check(null); };
        run.Click+=delegate { Check(false); };
        measure.Click+=delegate { Check(true); };
        FormClosing+=delegate {closing=true;};
        Shown+=delegate {Check(null);};
        run.Enabled=measure.Enabled=false;
    }

    void State(string summary,string diagnostic,string explanation,bool ready) {
        title.Text=summary;
        code.Text=diagnostic;
        detail.Text=explanation;
        run.Enabled=measure.Enabled=ready;
        foreach(Button b in new[]{retry,run,measure}){
            b.BackColor=b.Enabled?accent:Color.FromArgb(238,241,243);
            b.ForeColor=b.Enabled?Color.White:ink;
            b.FlatAppearance.BorderColor=b.Enabled?accent:Color.FromArgb(152,164,170);
        }
    }

    void Busy() {
        State("점검실 실행 중","","열려 있는 점검실을 먼저 닫으세요.\n다른 판을 열려면 판을 고른 뒤 ‘다시 확인’을 누르세요.",false);
    }

    // null checks only. An explicit button click always requests a fresh check.
    internal void Check(bool? launch) {
        if(closing||Pending)return;
        Pending=true;
        retry.Enabled=variants.Enabled=false;
        State("연결 확인 중","OpenXR","헤드셋의 PC VR 화면을 열어 두세요.",false);
        bool expanded=air.Checked;
        string folder=Inspection.Folder(expanded);
        var worker=new BackgroundWorker();
        string stage="";
        worker.DoWork+=delegate(object sender,DoWorkEventArgs args) {
            foreach(string file in Inspection.Required)
                if(!File.Exists(Path.Combine(folder,file))) {args.Result="missing";return;}
            if(Inspection.Busy()){args.Result="busy";return;}
            args.Result=XrCheck.Check(folder,out stage);
        };
        worker.RunWorkerCompleted+=delegate(object sender,RunWorkerCompletedEventArgs args) {
            worker.Dispose();
            if(closing||IsDisposed||Disposing)return;
            retry.Enabled=variants.Enabled=true;
            Pending=false;
            if(args.Error!=null) {
                State("연결 확인 실패","OpenXR","Windows용 통합 ZIP을 새 폴더에 모두 풀어 주세요.\n헤드셋용 PC 앱을 열고 OpenXR 설정을 확인하세요.\n준비되면 ‘다시 확인’을 누르세요.",false);
                return;
            }
            if(args.Result as string=="missing"){
                State("실습 파일 확인 필요",expanded?"공조 표시등 3/3":"기본판 2/2",
                    "통합 ZIP을 새 폴더에 모두 풀어 주세요.\nVR연결확인.exe와 native 폴더가 같은 위치에 있어야 합니다.\n실행 파일만 따로 옮기면 점검실을 열 수 없습니다.",false);
                return;
            }
            if(args.Result as string=="busy"){ Busy();return; }
            int result=(int)args.Result;
            string label=stage+"   "+result;
            if(result==-35 && stage=="xrGetSystem"){
                State("헤드셋 연결 대기",label,
                    "USB를 연결한 뒤 헤드셋에서 PC VR 화면까지 들어가세요.\nQuest 3는 빠른 설정에서 Quest Link를 실행하세요.\nPC VR 화면이 보이면 아래 ‘다시 확인’을 누르세요.",false);
                return;
            }
            if(result!=0) {
                State("OpenXR 확인 필요",label,
                    "PC에서 헤드셋용 앱을 열고 OpenXR 설정을 확인하세요.\n헤드셋을 착용하고 PC VR 화면이 뜨면 ‘다시 확인’을 누르세요.\n같은 문제가 반복되면 위의 함수 이름과 숫자를 기록하세요.",false);
                return;
            }
            if(!launch.HasValue) {
                State("VR 실행 준비 완료",label,
                    "점검실만 열려면 ‘VR 실습 시작’을 누르세요.\n‘720프레임 측정’을 누르면 실습 중에 엔진 시간이 기록됩니다.\n헤드셋 안에 방이 보이는지 확인한 뒤 표지를 겨눠 보세요.",true);
                return;
            }
            try {
                if(Inspection.Busy()){ Busy();return; }
                using(Process app=Process.Start(Inspection.StartInfo(expanded,launch.Value))){}
                State(launch.Value?"점검실 실행 요청 · 측정":"점검실 실행 요청",label,
                    "헤드셋 안에 점검실이 나타나는지 확인하세요.\n모니터에만 방이 보인다면 착용 시험으로 기록하지 마세요.\n점검실을 닫은 뒤 ‘다시 확인’을 누르면 다시 실행할 수 있습니다.",false);
            } catch(Exception) {
                State("실행 파일 확인 필요","Inspection.exe",
                    "Windows 통합 ZIP을 새 폴더에 모두 풀어 주세요.\n선택한 판의 Windows 폴더에 Inspection.exe가 있는지 확인하세요.",false);
            }
        };
        worker.RunWorkerAsync();
    }

    [STAThread] public static void Main() {
        bool first;
        using(var single=new Mutex(true,@"Local\VRBookOpenXRCheck59",out first)){
            if(!first){MessageBox.Show("이미 열린 PC VR 연결 확인 창을 사용하세요.","PC VR 연결 확인");return;}
            Application.EnableVisualStyles();
            Application.SetCompatibleTextRenderingDefault(false);
            Application.Run(new LinkWindow());
        }
    }
}
