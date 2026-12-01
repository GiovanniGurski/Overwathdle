@echo off
title Overwatchdle - Servidor de Desenvolvimento
for /f "tokens=*" %%i in ('fnm env --shell cmd') do %%i
echo Iniciando Overwatchdle em http://localhost:5173 ...
call npm.cmd run dev
pause
