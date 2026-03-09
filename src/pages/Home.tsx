function Home() {
  const user = localStorage.getItem("user")
    ? JSON.parse(localStorage.getItem("user") as string)
    : null

  return (
    <div>
      <h1>Welcome, {user.name}</h1>
      <img src={user.picture} alt="profile" />
      <p>Email: {user.email}</p>
    </div>
  );
}

export default Home;