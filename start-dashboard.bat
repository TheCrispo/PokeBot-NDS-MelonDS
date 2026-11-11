@echo off
setlocal

set "POKEBOT_PORTABLE_NODE=%~dp0..\node-portable"
if exist "%POKEBOT_PORTABLE_NODE%\node.exe" if exist "%POKEBOT_PORTABLE_NODE%\npm.cmd" set "PATH=%POKEBOT_PORTABLE_NODE%;%PATH%"

where node.exe >nul 2>&1
if errorlevel 1 goto missing_node
where npm.cmd >nul 2>&1
if errorlevel 1 goto missing_node

pushd "%~dp0dashboard"
if errorlevel 1 exit /b 1
if not exist "node_modules\.package-lock.json" (
    call npm.cmd ci
    if errorlevel 1 goto install_failed
)

call npm.cmd start
set "POKEBOT_EXIT_CODE=%ERRORLEVEL%"
popd
if not "%POKEBOT_EXIT_CODE%"=="0" pause
exit /b %POKEBOT_EXIT_CODE%

:install_failed
popd
echo Failed to install dashboard dependencies.
pause
exit /b 1

:missing_node
echo Node.js and npm are required. Use the sibling node-portable folder or install Node.js.
pause
exit /b 1
