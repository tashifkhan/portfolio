import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Image from "next/image";
import Header from "@/components/home/Header";
import { Analytics } from "@vercel/analytics/react";
import { AuthProvider } from "@/lib/auth";
import { TooltipStatsProvider } from "@/context/TooltipStatsContext";
import { PostHogProvider } from "@/components/PostHogProvider";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
	title: "<khan/ tashif> | Portfolio",
	description: "This is brief showcase of my skills and projects",
	manifest: "/manifest.json",
	themeColor: "#f97316",
	appleWebApp: {
		capable: true,
		statusBarStyle: "default",
		title: "Tashif's Portfolio",
	},
	viewport: {
		width: "device-width",
		initialScale: 1,
		maximumScale: 1,
	},
	icons: {
		icon: [
			{ url: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
			{ url: "/icon-512x512.png", sizes: "512x512", type: "image/png" },
		],
		apple: [
			{ url: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
		],
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" suppressHydrationWarning>
			<body className={inter.className}>
				<PostHogProvider>
					<div className="fixed inset-0 -z-10">
						<Image
							src="/bg02.jpg"
							alt="Background"
							fill
							priority
							quality={100}
							className="object-cover"
							sizes="100vw"
						/>
					</div>
					<Analytics
						scriptSrc="/_va/script.js"
						viewEndpoint="/_va/view"
						eventEndpoint="/_va/event"
					/>
					<TooltipStatsProvider
						githubUsername="tashifkhan"
						leetcodeUsername="khan-tashif"
					>
						<Header />
						<AuthProvider>{children}</AuthProvider>
					</TooltipStatsProvider>
				</PostHogProvider>
			</body>
		</html>
	);
}
