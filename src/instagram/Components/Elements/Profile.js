// Shown when Instagram sends no profile picture (personal accounts never do). Bundled, so it loads nothing from other sites.
const PLACEHOLDER = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#e5e7eb"/><circle cx="32" cy="25" r="11" fill="#9ca3af"/><path d="M12 56c2-11 10-17 20-17s18 6 20 17z" fill="#9ca3af"/></svg>');

// Blocks saved before 1.0.10 may still hold the old default, a remote bplugins-logo.png that no longer exists: it counts as empty.
const isOldDefault = url => /\/bplugins-logo\.png$/.test(url);

const Profile = ({ attributes, user }) => {

	const { isProfile, profileImg } = attributes;
	const { username, profile_picture_url } = user;

	const link = `https://www.instagram.com/${username}`;
	const fallback = profileImg && !isOldDefault(profileImg) ? profileImg : PLACEHOLDER;

	return isProfile && <div className='msfbp-instagram-profile'>
		<a className='msfbp-profile-img' href={link} target='_blank' rel='noreferrer'>
			<img src={profile_picture_url || fallback} alt={username} />
		</a>

		<div className='msfbp-profile-text'>
			<a className='msfbp-user-name' href={link} target='_blank' rel='noreferrer'>@{username}</a>

		</div>
	</div>
}
export default Profile;
