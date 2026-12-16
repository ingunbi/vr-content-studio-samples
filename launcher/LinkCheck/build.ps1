$ErrorActionPreference = 'Stop'
$compiler = Join-Path $env:WINDIR 'Microsoft.NET\Framework64\v4.0.30319\csc.exe'
if (-not (Test-Path -LiteralPath $compiler -PathType Leaf)) {
    throw '64비트 .NET Framework C# 컴파일러를 찾지 못했습니다.'
}
$source = Join-Path $PSScriptRoot 'VRLinkCheck.cs'
$target = Join-Path $PSScriptRoot 'VR연결확인.exe'
& $compiler /nologo /optimize+ /platform:x64 /target:winexe /reference:System.Windows.Forms.dll /reference:System.Drawing.dll "/out:$target" $source
if ($LASTEXITCODE -ne 0) { throw 'C# 빌드 실패' }
Write-Output $target
