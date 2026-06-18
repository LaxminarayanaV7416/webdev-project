function Header({ data, loading, error }) {
	return (
		<header style={{ padding: '20px', backgroundColor: '#f5f5f5', borderRadius: '8px', marginBottom: '20px' }}>
			<h2>API Response from httpbin.org</h2>
			{loading && <p>Loading...</p>}
			{error && <p style={{ color: 'red' }}>Error: {error}</p>}
			{data && (
				<pre style={{
					backgroundColor: '#282c34',
					color: '#61dafb',
					padding: '15px',
					borderRadius: '5px',
					overflow: 'auto',
					textAlign: 'left',
					fontSize: '14px'
				}}>
					{JSON.stringify(data, null, 2)}
				</pre>
			)}
		</header>
	);
}

export default Header;
