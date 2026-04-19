import axios from "axios";
import { useEffect, useState } from "react";

const BASE_URL = "http://localhost:3000";

const MainPage = () => {
	const [dataSmarpthones, setDataSmartphones] = useState([]);

	useEffect(
		// Function Callback yang akan dijalankan (yang memiliki side-effect / hasil non-deterministik)
		() => {
			const comotDataDariBackend = async () => {
				try {
					const token = localStorage.getItem("sekarepmu");

					// axios.get(urlString, options)
					// axios.post(urlString, dataDalamBentukJson, options)
					const { data } = await axios.get(`${BASE_URL}/smartphones`, {
						headers: {
							Authorization: `Bearer ${token}`,
						},
					});

					console.log(data);

					// return data;
					setDataSmartphones(data.data);
				} catch (err) {
					console.log(err);
				}
			};

			comotDataDariBackend();
		},
		// Array of Dependency List
		[],
	);

	return (
		<main className="w-full min-h-screen flex flex-col items-center justify-center">
			<h1 className="text-3xl">Halaman Utama</h1>

			<table>
				<thead>
					<tr>
						<th>Id</th>
						<th>Name</th>
						<th>Id</th>
						<th>Name</th>
					</tr>
				</thead>

				<tbody>
					{dataSmarpthones.map((smartphone, idx) => {
						// console.log(idx);

						if (idx % 2 === 0) {
							return (
								<tr>
									<td>{smartphone.id}</td>
									<td>{smartphone.name}</td>
									<td>{dataSmarpthones[idx + 1].id}</td>
									<td>{dataSmarpthones[idx + 1].name}</td>
								</tr>
							);
						}
					})}
				</tbody>
			</table>
		</main>
	);
};

export default MainPage;
