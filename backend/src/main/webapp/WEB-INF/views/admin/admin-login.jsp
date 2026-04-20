<%@ page language="java" contentType="text/html; charset=UTF-8"
	pageEncoding="UTF-8"%>
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Insert title here</title>
</head>
<body>
	<form action="/admin/login" method="post">
		<input type="text" name="username" placeholder="Admin Username"
			required /> <input type="password" name="password"
			placeholder="Password" required />
		<button type="submit">Login</button>
		<p style="color: red">${error}</p>
	</form>

</body>
</html>