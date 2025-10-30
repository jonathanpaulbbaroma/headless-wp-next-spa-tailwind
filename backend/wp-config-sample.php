
<?php
/**
 * Sample wp-config for headless WP - edit and copy to wp-config.php
 */
define('DB_NAME', 'database_name_here');
define('DB_USER', 'username_here');
define('DB_PASSWORD', 'password_here');
define('DB_HOST', 'localhost');

// JWT secret - replace with a long random string
define('JWT_AUTH_SECRET_KEY', 'change_this_to_a_long_random_string');
define('MY_API_KEY', 'change_me');

// ... rest of wp-config as needed
?>
