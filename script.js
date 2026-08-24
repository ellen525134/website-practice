const helloLine = document.querySelector("#hello-line");
const aboutOptions = document.querySelector(".about-options");
const factsGallery = document.querySelector(".photo-gallery");
const photoStrings = document.querySelectorAll(".photo-strings .photo-string");

if (helloLine) {
	const lines = [
		{ element: helloLine, text: "Hello" },
		{ element: document.querySelector("#welcome-line"), text: "welcome to my webpage" }
	];
	let lineIndex = 0;
	let letterIndex = 0;
	const picture = document.querySelector("#profile-picture");
	const aboutPreview = document.querySelector("#about-preview");
	const aboutPrompt = document.querySelector("#about-prompt");

	function typeNextLetter() {
		const currentLine = lines[lineIndex];

		if (letterIndex < currentLine.text.length) {
			currentLine.element.textContent += currentLine.text[letterIndex];
			letterIndex += 1;
			setTimeout(typeNextLetter, 70);
			return;
		}

		if (lineIndex < lines.length - 1) {
			lineIndex += 1;
			letterIndex = 0;
			setTimeout(typeNextLetter, 140);
			return;
		}

		showPictureAfterLoad();
	}

	function showPictureAfterLoad() {
		if (!picture.complete || picture.naturalWidth === 0) {
			picture.addEventListener("load", showPictureAfterLoad, { once: true });
			return;
		}

		aboutPreview.classList.add("is-visible");
		setTimeout(() => {
			aboutPrompt.classList.add("is-visible");
		}, 1000);
	}

	typeNextLetter();
}

if (aboutOptions) {
	setTimeout(() => {
		aboutOptions.classList.add("is-visible");
	}, 500);
}

if (factsGallery) {
	const factsLightbox = document.querySelector("#lightbox");
	const photoGroups = document.querySelectorAll(".photo-gallery .photo-group");
	const lightboxImage = document.querySelector("#lightbox-image");
	const lightboxClose = document.querySelector(".lightbox-close");

	photoGroups.forEach((group, index) => {
		setTimeout(() => {
			group.classList.add("is-visible");
		}, 300 + index * 300);
	});

	document.querySelectorAll(".photo-gallery img").forEach((photo) => {
		photo.addEventListener("click", () => {
			lightboxImage.src = photo.src;
			lightboxImage.alt = photo.alt;
			factsLightbox.hidden = false;
			document.body.classList.add("lightbox-open");
			requestAnimationFrame(() => factsLightbox.classList.add("is-open"));
			lightboxClose.focus();
		});
	});

	function closeFactsLightbox() {
		factsLightbox.classList.remove("is-open");
		document.body.classList.remove("lightbox-open");
		setTimeout(() => {
			factsLightbox.hidden = true;
			lightboxImage.src = "";
		}, 250);
	}

	lightboxClose.addEventListener("click", closeFactsLightbox);
	factsLightbox.addEventListener("click", (event) => {
		if (event.target === factsLightbox) closeFactsLightbox();
	});
	document.addEventListener("keydown", (event) => {
		if (event.key === "Escape" && !factsLightbox.hidden) closeFactsLightbox();
	});
}

if (photoStrings.length > 0) {
	photoStrings.forEach((photoString, index) => {
		setTimeout(() => {
			photoString.classList.add("is-visible");
		}, index * 300);
	});

	const galleryLightbox = document.querySelector("#lightbox");
	const galleryLightboxImage = document.querySelector("#lightbox-image");
	const galleryLightboxClose = document.querySelector(".lightbox-close");

	document.querySelectorAll(".photo-strings img").forEach((photo) => {
		photo.addEventListener("click", () => {
			galleryLightboxImage.src = photo.src;
			galleryLightboxImage.alt = photo.alt;
			galleryLightbox.hidden = false;
			document.body.classList.add("lightbox-open");
			requestAnimationFrame(() => galleryLightbox.classList.add("is-open"));
			galleryLightboxClose.focus();
		});
	});

	function closeGalleryLightbox() {
		galleryLightbox.classList.remove("is-open");
		document.body.classList.remove("lightbox-open");
		setTimeout(() => {
			galleryLightbox.hidden = true;
			galleryLightboxImage.src = "";
		}, 250);
	}

	galleryLightboxClose.addEventListener("click", closeGalleryLightbox);
	galleryLightbox.addEventListener("click", (event) => {
		if (event.target === galleryLightbox) closeGalleryLightbox();
	});
	document.addEventListener("keydown", (event) => {
		if (event.key === "Escape" && !galleryLightbox.hidden) closeGalleryLightbox();
	});
}
