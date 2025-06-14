declare type ResolvedPost = {
	id: string;
	image: string;
	caption: string;
	location: string;
	poster: table.User;
	likes: number;
	liked: boolean;
	ownsPost: boolean;
	comments: number;
};
