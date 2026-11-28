<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>Expense Tracker demo</title></head><body>
<h1>Expense Tracker demo</h1>
<#if messagesPerField.existsError('username','password')><p>Demo sign-in failed. Please retry later.</p><#else>
<form id="demo-login" action="${url.loginAction}" method="post">
<input type="hidden" name="username" value="testuser">
<input type="hidden" name="password" value="public-demo-only-2026">
<button type="submit">Enter demo</button></form>
<script src="${url.resourcesPath}/js/demo.js"></script>
</#if></body></html>
