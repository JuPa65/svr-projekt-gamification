# Aufruf: powershell -File pdf.ps1 <docx> [<docx> ...]
# Speichert jede Word-Datei als PDF gleichen Namens im selben Ordner.
$ErrorActionPreference = 'Stop'
$word = New-Object -ComObject Word.Application
$word.Visible = $false
$word.DisplayAlerts = 0
try {
    foreach ($a in $args) {
        $docx = (Resolve-Path -LiteralPath $a).Path
        $pdf = [System.IO.Path]::ChangeExtension($docx, '.pdf')
        if (Test-Path -LiteralPath $pdf) { Write-Output "Uebersprungen, PDF existiert: $pdf"; continue }
        $doc = $word.Documents.Open($docx, $false, $true)
        $doc.SaveAs2([ref]$pdf, [ref]17)
        $seiten = $doc.ComputeStatistics(2)
        $doc.Close($false)
        Write-Output "PDF erzeugt ($seiten Seiten): $pdf"
    }
}
finally {
    $word.Quit()
}
