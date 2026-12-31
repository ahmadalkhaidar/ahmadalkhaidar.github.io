const Logo = ({ compact = false }) => (
	<span className="brand-lockup">
		<svg className="brand-mark" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
			<rect width="64" height="64" rx="10" className="brand-tile" />
			<path
				className="brand-glyph"
				fillRule="evenodd"
				d="M22 11 L30 11 L42 52 L34 52 L31.5 43 L20.5 43 L18 52 L10 52 Z M26 24 L22.5 36 L29.5 36 Z"
			/>
			<path className="brand-cursor" d="M47 38 L56 38 L56 52 L47 52 Z" />
		</svg>
		{!compact && (
			<span className="brand-text">
				<span className="brand-name">Ahmad Al Khaidar</span>
				<span className="brand-role">Full-Stack Developer</span>
			</span>
		)}
	</span>
);

export default Logo;
