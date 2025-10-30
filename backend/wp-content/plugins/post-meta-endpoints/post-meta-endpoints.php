
<?php
/**
 * Plugin Name: Post Meta Endpoints
 * Description: Adds simple like/unlike endpoints and likes count for posts.
 */
add_action('rest_api_init', function () {
    register_rest_route('headless/v1', '/post/(?P<id>\d+)/like', array(
        'methods' => 'POST',
        'callback' => 'h_like_post',
        'permission_callback' => function () { return is_user_logged_in(); },
    ));
    register_rest_route('headless/v1', '/post/(?P<id>\d+)/likes', array(
        'methods' => 'GET',
        'callback' => 'h_get_likes',
        'permission_callback' => '__return_true',
    ));
});

function h_like_post($request) {
    $post_id = intval($request['id']);
    $user_id = get_current_user_id();
    if (!$user_id) return new WP_Error('not_logged_in','Login required', array('status'=>401));

    $likes = get_post_meta($post_id, 'headless_likes', true) ?: array();
    if (in_array($user_id, $likes)) {
        // unlike
        $likes = array_values(array_diff($likes, array($user_id)));
    } else {
        $likes[] = $user_id;
    }
    update_post_meta($post_id, 'headless_likes', $likes);
    return rest_ensure_response(array('likes_count' => count($likes), 'liked' => in_array($user_id,$likes)));
}

function h_get_likes($request) {
    $post_id = intval($request['id']);
    $likes = get_post_meta($post_id, 'headless_likes', true) ?: array();
    return rest_ensure_response(array('likes_count' => count($likes)));
}
