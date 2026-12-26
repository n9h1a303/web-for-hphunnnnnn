@echo off
title Kich Luu Quang Vu
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0may-chu.ps1"
if errorlevel 1 pause
