# Скрипт для создания репозитория на GitHub и отправки кода
# Требуется: Personal Access Token (PAT) от GitHub

param(
    [string]$Token = "",
    [string]$RepoName = "Calculator_ts-react",
    [string]$Username = "ElnarGasanov"
)

if ([string]::IsNullOrEmpty($Token)) {
    Write-Host "Для создания репозитория необходим GitHub Personal Access Token." -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Инструкция:" -ForegroundColor Cyan
    Write-Host "1. Перейдите на https://github.com/settings/tokens" -ForegroundColor White
    Write-Host "2. Создайте новый токен (Generate new token -> Generate new token (classic))" -ForegroundColor White
    Write-Host "3. Выберите scope: repo" -ForegroundColor White
    Write-Host "4. Скопируйте токен и запустите скрипт с параметром -Token 'ваш_токен'" -ForegroundColor White
    Write-Host ""
    Write-Host "Или создайте репозиторий вручную:" -ForegroundColor Cyan
    Write-Host "1. Перейдите на https://github.com/new" -ForegroundColor White
    Write-Host "2. Создайте репозиторий с именем: $RepoName" -ForegroundColor White
    Write-Host "3. НЕ инициализируйте его с README, .gitignore или лицензией" -ForegroundColor White
    Write-Host "4. Затем выполните команды:" -ForegroundColor White
    Write-Host "   git remote add origin https://github.com/$Username/$RepoName.git" -ForegroundColor Green
    Write-Host "   git branch -M main" -ForegroundColor Green
    Write-Host "   git push -u origin main" -ForegroundColor Green
    exit
}

Write-Host "Создание репозитория на GitHub..." -ForegroundColor Cyan

$headers = @{
    "Authorization" = "token $Token"
    "Accept" = "application/vnd.github.v3+json"
}

$body = @{
    name = $RepoName
    description = "Calculator with React and TypeScript"
    private = $false
} | ConvertTo-Json

try {
    $response = Invoke-RestMethod -Uri "https://api.github.com/user/repos" -Method Post -Headers $headers -Body $body -ContentType "application/json"
    Write-Host "Репозиторий успешно создан!" -ForegroundColor Green
    Write-Host "URL: $($response.html_url)" -ForegroundColor Green
    
    # Добавляем remote и пушим
    Write-Host "Добавление remote..." -ForegroundColor Cyan
    git remote remove origin 2>$null
    git remote add origin "https://github.com/$Username/$RepoName.git"
    
    Write-Host "Отправка кода на GitHub..." -ForegroundColor Cyan
    git branch -M main
    git push -u origin main
    
    Write-Host "Готово! Репозиторий создан и код отправлен." -ForegroundColor Green
    Write-Host "URL репозитория: $($response.html_url)" -ForegroundColor Green
} catch {
    Write-Host "Ошибка: $($_.Exception.Message)" -ForegroundColor Red
    if ($_.Exception.Response.StatusCode -eq 401) {
        Write-Host "Неверный токен. Проверьте ваш Personal Access Token." -ForegroundColor Red
    } elseif ($_.Exception.Response.StatusCode -eq 422) {
        Write-Host "Репозиторий с таким именем уже существует." -ForegroundColor Yellow
        Write-Host "Попытка добавить remote и отправить код..." -ForegroundColor Cyan
        git remote remove origin 2>$null
        git remote add origin "https://github.com/$Username/$RepoName.git"
        git branch -M main
        git push -u origin main
    }
}

