import axios from "axios";
import { useState } from "react";

const BASE_URL = "http://localhost:3000";

const RegisterPage = () => {
	const [username, setUsername] = useState("");
	const [password, setPassword] = useState("");

	const formOnSubmitHandler = async (event) => {
		event.preventDefault();

		// API Call ke Backend kita
		try {
			const { data } = await axios.post(`${BASE_URL}/users/register`, {
				// Kiri adalah key dari backend punya data
				// Kanan adalah value dari React kita yang akan dikirimkan
				username,
				password,
			});

			console.log(data);

			// TODO: Pindah Halaman
		} catch (err) {
			console.log(err);
		}
	};

	return (
		<main className="w-full min-h-screen flex items-center justify-center">
			<form className="flex flex-col gap-4" onSubmit={formOnSubmitHandler}>
				<div>
					<p className="text-3xl">Halaman Register</p>
				</div>
				<input
					type="text"
					name="username"
					placeholder="Username"
					value={username}
					onChange={(event) => {
						setUsername(event.target.value);
					}}
				/>
				<input
					type="password"
					name="password"
					placeholder="Password"
					value={password}
					onChange={(event) => {
						setPassword(event.target.value);
					}}
				/>
				<button
					className="px-4 py-2 bg-gray-100 hover:bg-gray-200 hover:text-zinc-700 transition-colors duration-300"
					type="submit"
				>
					Register Now
				</button>
			</form>
		</main>
	);
};

export default RegisterPage;
