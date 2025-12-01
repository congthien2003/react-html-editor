import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import Editor from "@monaco-editor/react";
import { Button } from "./ui/button";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
export default function EmailEditorPage() {
	const [html, setHtml] = useState(
		"<h2>Hello {{fullName}}</h2>\n<p>Your email: {{email}}</p>"
	);
	const [object, setObject] = useState({
		fullName: "John Doe",
		email: "john@gmail.com",
	});

	const onSaveChange = () => {
		console.log("Saved HTML:", html);
	};

	const parseTemplate = (template: string, data: Record<string, string>) => {
		return template.replace(
			/{{(.*?)}}/g,
			(_, key) => data[key.trim()] || ""
		);
	};

	return (
		<div className="flex flex-col items-center p-6 bg-gray-100 dark:bg-gray-900">
			<div className="grid grid-cols-2 gap-4 p-6 h-[80vh] w-full bg-gray-100 dark:bg-gray-900">
				{/* Editor */}
				<Card className="h-full shadow-xl rounded-2xl overflow-hidden">
					<CardContent className="p-0 h-full flex flex-col">
						<div className="p-4 border-b dark:border-gray-700">
							<h2 className="text-xl font-bold">
								Template Editor (Monaco)
							</h2>
						</div>

						<div className="flex-1">
							<Editor
								height="100%"
								defaultLanguage="html"
								theme="vs-dark"
								value={html}
								onChange={(value) => setHtml(value || "")}
								options={{
									fontSize: 14,
									minimap: { enabled: false },
									scrollBeyondLastLine: false,
									wordWrap: "on",
									automaticLayout: true,
								}}
							/>
						</div>
					</CardContent>
				</Card>

				{/* Preview */}
				<Card className="h-full shadow-xl rounded-2xl overflow-hidden bg-white dark:bg-gray-800">
					<CardContent className="p-4 h-full overflow-auto">
						<h2 className="text-xl font-bold mb-3">Preview</h2>
						{/* <div
							className="prose dark:prose-invert max-w-none"
							dangerouslySetInnerHTML={{
								__html: parseTemplate(html, object),
							}}
						/> */}
						<iframe
							style={{
								width: "100%",
								height: "100%",
								border: "none",
							}}
							srcDoc={parseTemplate(html, object)}
						/>
					</CardContent>
				</Card>
			</div>
			<div className="">
				<Button variant="outline" onClick={onSaveChange}>
					Save changes
				</Button>
				<Dialog>
					<DialogTrigger>Open</DialogTrigger>
					<DialogContent>
						<DialogHeader>
							<DialogTitle>Edit Object</DialogTitle>
							<DialogDescription>
								<div className="p-4">
									<textarea
										className="w-full h-60 p-2 border rounded-md"
										value={JSON.stringify(object, null, 2)}
										onChange={(e) =>
											setObject(
												JSON.parse(e.target.value)
											)
										}
									/>
								</div>
							</DialogDescription>
						</DialogHeader>
						<DialogFooter>
							<DialogClose asChild>
								<Button variant="outline">Cancel</Button>
							</DialogClose>
						</DialogFooter>
					</DialogContent>
				</Dialog>
			</div>
		</div>
	);
}
