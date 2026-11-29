<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>Expense Tracker demo</title>
<style>body{visibility:hidden}</style></head><body>
<h1>Expense Tracker demo</h1>
<#if messagesPerField.existsError('username','password')>
<style>body{visibility:visible}</style>
<p>Demo sign-in failed. Please retry later.</p>
<#else>
<form id="demo-login" action="${url.loginAction}" method="post">
<input type="hidden" name="username" value="testuser">
<input type="hidden" name="password" value="public-demo-only-2026">
<button type="submit">Enter demo</button></form>
<script>document.getElementById("demo-login")?.requestSubmit();</script>
</#if></body></html>
