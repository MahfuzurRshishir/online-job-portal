<?php
	$conn = mysqli_connect('127.0.0.1', 'root', '', 'job_market');

	if (!$conn) {
		die("Connection failed: " . mysqli_connect_error());
	}
?>
