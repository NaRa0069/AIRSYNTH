@echo off
setlocal
cd /d "%~dp0"
if exist "%~dp0runtime\python.exe" goto bundled
where py >nul 2>nul
if not errorlevel 1 goto usepy
where python >nul 2>nul
if not errorlevel 1 goto usepython
echo Python runtime not found. Please extract the entire ZIP.
pause
goto finished
:bundled
"%~dp0runtime\python.exe" -B "%~dp0launch_local.py"
if errorlevel 1 pause
goto finished
:usepy
py -3 -B "%~dp0launch_local.py"
if errorlevel 1 pause
goto finished
:usepython
python -B "%~dp0launch_local.py"
if errorlevel 1 pause
:finished
endlocal
