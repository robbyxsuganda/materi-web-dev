import { actions, isActionError, isInputError } from "astro:actions";
import { navigate } from "astro:transitions/client";
import { persistUserId } from "@/stores";
import { useState } from "react";
import { type SubmitHandler, useForm } from "react-hook-form";

type Inputs = {
	registered_email?: string;
	gcsb_url: string;
	gdev_url: string;
	legal_name: string;
};

const EmailForm = () => {
	// TODO: This can be change to store state if needed
	const $isReady = true;
	const [isButtonDisabled, setIsButtonDisabled] = useState(false);

	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<Inputs>();

	const onSubmitHandler: SubmitHandler<Inputs> = async (data, e) => {
		try {
			e?.preventDefault();

			setIsButtonDisabled(true);

			const { data: actionData, error } = await actions.actionEmailSubmission({
				registered_email: data.registered_email,
				gcsb_url: data.gcsb_url,
				gdev_url: data.gdev_url,
				legal_name: data.legal_name,
			});

			if (!isActionError(error) && !isInputError(error) && actionData?.data) {
				persistUserId.set(actionData.data.insertedId);
				navigate("/quiz");
			}
		} catch (error) {
			console.error(error);
		} finally {
			setIsButtonDisabled(false);
		}
	};

	return (
		<form
			onSubmit={handleSubmit(onSubmitHandler)}
			className={`mt-2 w-full max-w-md space-y-4 transition-all duration-500 ease-in-out ${
				$isReady
					? "opacity-100 translate-y-0"
					: "opacity-0 translate-y-4 pointer-events-none"
			}`}
		>
			<div className="space-y-4">
				<div className="space-y-2">
					<label htmlFor="legal_name" className="block text-sm font-medium">
						Legal Name
						<span className="text-red-300">*</span>
					</label>
					<input
						id="legal_name"
						type="text"
						placeholder="Your full legal name"
						{...register("legal_name", {
							required: "Legal name is required",
						})}
						className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 bg-white/50 backdrop-blur-sm"
					/>
					{errors.legal_name && (
						<p className="text-red-400 text-sm font-semibold">
							{errors.legal_name.message}
						</p>
					)}
				</div>

				<div className="space-y-2">
					<label
						htmlFor="registered_email"
						className="block text-sm font-medium"
					>
						Registered Email
						<span className="text-red-300">*</span>
					</label>
					<input
						id="registered_email"
						type="email"
						placeholder="e.g. your.email@gmail.com"
						{...register("registered_email", {
							pattern: {
								value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
								message: "Please enter a valid email address",
							},
							required: "Email is required",
						})}
						className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 bg-white/50 backdrop-blur-sm"
					/>
					{errors.registered_email && (
						<p className="text-red-400 text-sm font-semibold">
							{errors.registered_email.message}
						</p>
					)}
				</div>

				<div className="space-y-2">
					<label htmlFor="gcsb_url" className="block text-sm font-medium">
						Google Cloud Skill Boost Profile URL
						<span className="text-red-300">*</span>
					</label>
					<input
						id="gcsb_url"
						type="url"
						placeholder="https://www.cloudskillsboost.google/..."
						{...register("gcsb_url", {
							required: "GCSB Profile URL is required",
							pattern: {
								value: /^https:\/\/(www\.)?cloudskillsboost\.google/,
								message: "Must be a valid Cloud Skill Boost URL",
							},
						})}
						className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 bg-white/50 backdrop-blur-sm"
					/>
					{errors.gcsb_url && (
						<p className="text-red-400 text-sm font-semibold">
							{errors.gcsb_url.message}
						</p>
					)}
				</div>

				<div className="space-y-2">
					<label htmlFor="gdev_url" className="block text-sm font-medium">
						Google Developers Profile URL
						<span className="text-red-300">*</span>
					</label>
					<input
						id="gdev_url"
						type="url"
						placeholder="https://g.dev/... or https://developers.google.com/profile/..."
						{...register("gdev_url", {
							required: "Google Developers Profile URL is required",
							pattern: {
								value:
									/^https:\/\/(developers\.google\.com\/profile\/|g\.dev\/)/,
								message:
									"Must be a valid Google Developers Profile URL (g.dev or developers.google.com/profile)",
							},
						})}
						className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 bg-white/50 backdrop-blur-sm"
					/>
					{errors.gdev_url && (
						<p className="text-red-400 text-sm font-semibold">
							{errors.gdev_url.message}
						</p>
					)}
				</div>
			</div>

			<div className="text-sm mb-4">
				<p className="font-medium mb-2">
					By clicking "Let's Start the Quiz" button, you acknowledge that:
				</p>
				<ul className="list-disc list-inside space-y-1 pl-2">
					<li>You can only submit one quiz attempt per email address</li>
					<li>
						Duplicate submissions using the same email will be disqualified
					</li>
					<li>Your submission will be reviewed for eligibility</li>
				</ul>
			</div>

			<button
				type="submit"
				className="w-full px-4 py-2 font-medium rounded-lg transition-colors duration-300 ease-in-out bg-[#34A853] hover:bg-[#2E994A] text-white disabled:text-gray-400 disabled:bg-gray-300"
				disabled={isButtonDisabled}
			>
				Let's Start the Quiz
			</button>
		</form>
	);
};

export default EmailForm;
