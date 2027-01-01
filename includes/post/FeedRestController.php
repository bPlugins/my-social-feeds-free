<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * REST routes of the msfbp post type. WordPress lets every visitor read the published posts of a REST post type,
 * also of one that is not public, so reading asks for the right to edit feeds here.
 */
class MSFBP_Feed_REST_Controller extends WP_REST_Posts_Controller {

	public function get_items_permissions_check( $request ) {
		$allowed = $this->msfbp_can_read();
		return true === $allowed ? parent::get_items_permissions_check( $request ) : $allowed;
	}

	public function get_item_permissions_check( $request ) {
		$allowed = $this->msfbp_can_read();
		return true === $allowed ? parent::get_item_permissions_check( $request ) : $allowed;
	}

	private function msfbp_can_read() {
		$type = get_post_type_object( $this->post_type );
		if ( $type && current_user_can( $type->cap->edit_posts ) ) {
			return true;
		}
		return new WP_Error( 'rest_forbidden', __( 'Sorry, you are not allowed to view these feeds.', 'my-social-feeds' ), [ 'status' => rest_authorization_required_code() ] );
	}
}
