const OWNER = 'carloslurquim';
const REPOSITORY = 'template';
const API = 'https://api.github.com';
const REPOSITORY_API = `${API}/repos/${OWNER}/${REPOSITORY}`;

const COPY = {
	en: {
		eyebrow: 'PERSONAL REPOSITORY STANDARD',
		hero: 'A small, language-agnostic starting point for personal software repositories.',
		contents: 'Documentation',
		sidebar: 'Pages are read from this repository and rendered by GitHub.',
		loading: 'Loading Markdown from GitHub…',
		loadingPages: 'Loading pages…',
		loadingApi: 'Loading public GitHub API data…',
		liveApi: 'Live metadata and Markdown from the public GitHub API · no token required.',
		unavailableApi:
			'Some repository metadata is unavailable. The Markdown links remain available on GitHub.',
		overview: 'Overview',
		architecture: 'Architecture',
		conventions: 'Conventions',
		scripts: 'Scripts',
		structure: 'Structure',
		version: 'Version',
		files: 'Files',
		stars: 'Stars',
		lastPush: 'Last push',
		unreleased: 'Unreleased',
		unavailable: 'Unavailable',
		documentError: 'The document could not be loaded from GitHub.',
		openSource: 'Open the Markdown source',
		docsError: 'Documentation index unavailable. Open the guides on GitHub.',
		footer: '© Carlos Lurqui',
	},
	es: {
		eyebrow: 'ESTÁNDAR PERSONAL DE REPOSITORIOS',
		hero: 'Una base pequeña e independiente del lenguaje para repositorios personales de software.',
		contents: 'Documentación',
		sidebar: 'Las páginas se leen de este repositorio y GitHub las convierte a HTML.',
		loading: 'Cargando Markdown desde GitHub…',
		loadingPages: 'Cargando páginas…',
		loadingApi: 'Consultando la API pública de GitHub…',
		liveApi: 'Metadatos y Markdown desde la API pública de GitHub · sin token.',
		unavailableApi:
			'Algunos metadatos no están disponibles. Los documentos siguen accesibles en GitHub.',
		overview: 'Introducción',
		architecture: 'Arquitectura',
		conventions: 'Convenciones',
		scripts: 'Scripts',
		structure: 'Estructura',
		version: 'Versión',
		files: 'Archivos',
		stars: 'Estrellas',
		lastPush: 'Último push',
		unreleased: 'Sin publicar',
		unavailable: 'No disponible',
		documentError: 'No se pudo cargar el documento desde GitHub.',
		openSource: 'Abrir el Markdown original',
		docsError: 'No se pudo cargar el índice. Abre las guías en GitHub.',
		footer: '© Carlos Lurqui',
	},
};

const DOCUMENT_LABELS = ['architecture', 'conventions', 'scripts', 'structure'];
const elements = {
	eyebrow: document.querySelector('#eyebrow'),
	heroCopy: document.querySelector('#hero-copy'),
	repoDescription: document.querySelector('#repo-description'),
	contents: document.querySelector('#contents-title'),
	navigation: document.querySelector('#document-navigation'),
	sidebar: document.querySelector('#sidebar-note'),
	article: document.querySelector('#document-content'),
	apiStatus: document.querySelector('#api-status'),
	sourceLink: document.querySelector('#source-link'),
	versionLabel: document.querySelector('#version-label'),
	filesLabel: document.querySelector('#files-label'),
	starsLabel: document.querySelector('#stars-label'),
	pushLabel: document.querySelector('#push-label'),
	version: document.querySelector('#stat-version'),
	files: document.querySelector('#stat-files'),
	stars: document.querySelector('#stat-stars'),
	push: document.querySelector('#stat-push'),
	footer: document.querySelector('#footer-copy'),
};

const state = {
	language: new URLSearchParams(window.location.search).get('lang') === 'es' ? 'es' : 'en',
	repository: null,
	documents: [],
	activeDocument: 'overview',
};

function copy() {
	return COPY[state.language];
}

function setLanguageText() {
	const text = copy();
	document.documentElement.lang = state.language;
	document.title =
		state.language === 'es' ? 'template · Documentación' : 'template · Documentation';
	elements.eyebrow.textContent = text.eyebrow;
	elements.heroCopy.textContent = text.hero;
	elements.contents.textContent = text.contents;
	elements.sidebar.textContent = text.sidebar;
	elements.versionLabel.textContent = text.version;
	elements.filesLabel.textContent = text.files;
	elements.starsLabel.textContent = text.stars;
	elements.pushLabel.textContent = text.lastPush;
	elements.footer.textContent = `${text.footer} · ${new Date().getFullYear()}`;
	elements.apiStatus.textContent = state.repository ? text.liveApi : text.loadingApi;

	for (const link of document.querySelectorAll('[data-language]')) {
		link.setAttribute('aria-current', String(link.dataset.language === state.language));
	}
}

async function getJson(path) {
	const response = await fetch(`${API}${path}`, {
		headers: {
			Accept: 'application/vnd.github+json',
			'X-GitHub-Api-Version': '2026-03-10',
		},
	});

	if (!response.ok) {
		throw new Error(`GitHub API returned ${response.status} for ${path}`);
	}

	return response.json();
}

function formatDate(value) {
	if (!value) return copy().unavailable;
	const date = new Date(value);
	if (Number.isNaN(date.getTime())) return copy().unavailable;
	return new Intl.DateTimeFormat(state.language === 'es' ? 'es-ES' : 'en-GB', {
		dateStyle: 'medium',
	}).format(date);
}

async function loadRepositoryMetadata() {
	state.repository = await getJson(`/repos/${OWNER}/${REPOSITORY}`);
	elements.repoDescription.textContent = state.repository.description || copy().hero;
	elements.sourceLink.href = state.repository.html_url;

	const branch = encodeURIComponent(state.repository.default_branch);
	const [tags, tree] = await Promise.all([
		getJson(`/repos/${OWNER}/${REPOSITORY}/tags?per_page=1`).catch(() => []),
		getJson(`/repos/${OWNER}/${REPOSITORY}/git/trees/${branch}?recursive=1`).catch(() => ({
			tree: [],
		})),
	]);

	const files = Array.isArray(tree.tree) ? tree.tree.filter((entry) => entry.type === 'blob') : [];
	elements.version.textContent = tags[0]?.name || copy().unreleased;
	elements.files.textContent = tree.truncated ? `${files.length}+` : String(files.length);
	elements.stars.textContent = String(state.repository.stargazers_count ?? 0);
	elements.push.textContent = formatDate(state.repository.pushed_at);
	elements.apiStatus.textContent = copy().liveApi;
}

function documentTitle(slug) {
	if (slug === 'overview') return copy().overview;
	if (DOCUMENT_LABELS.includes(slug)) return copy()[slug];
	return slug;
}

async function loadNavigation() {
	const directory = state.language === 'es' ? 'docs/es' : 'docs';
	const branch = encodeURIComponent(state.repository.default_branch);
	const entries = await getJson(`${REPOSITORY_API}/contents/${directory}?ref=${branch}`);
	const documents = entries
		.filter(
			(entry) =>
				entry.type === 'file' && entry.name.endsWith('.md') && entry.name !== 'overview.md',
		)
		.sort(
			(left, right) =>
				DOCUMENT_LABELS.indexOf(left.name.replace(/\.md$/, '')) -
				DOCUMENT_LABELS.indexOf(right.name.replace(/\.md$/, '')),
		);

	state.documents = [
		{
			slug: 'overview',
			path: state.language === 'es' ? 'docs/es/overview.md' : 'README.md',
		},
		...documents.map((entry) => ({
			slug: entry.name.replace(/\.md$/, ''),
			path: entry.path,
		})),
	];

	elements.navigation.replaceChildren();
	for (const item of state.documents) {
		const link = document.createElement('a');
		link.href = `?lang=${state.language}&doc=${item.slug}`;
		link.textContent = documentTitle(item.slug);
		link.dataset.document = item.slug;
		link.dataset.path = item.path;
		if (item.slug === state.activeDocument) link.setAttribute('aria-current', 'page');
		elements.navigation.append(link);
	}

	const requested = new URLSearchParams(window.location.search).get('doc') || 'overview';
	const selected = state.documents.find((item) => item.slug === requested) || state.documents[0];
	await loadDocument(selected);
}

function decodeBase64(value) {
	const binary = atob(value.replace(/\s/g, ''));
	const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
	return new TextDecoder('utf-8').decode(bytes);
}

async function loadDocument(item) {
	state.activeDocument = item.slug;
	const text = copy();
	elements.article.textContent = text.loading;

	for (const link of elements.navigation.querySelectorAll('a')) {
		if (link.dataset.document === item.slug) {
			link.setAttribute('aria-current', 'page');
		} else {
			link.removeAttribute('aria-current');
		}
	}

	const url = new URL(window.location.href);
	url.searchParams.set('lang', state.language);
	url.searchParams.set('doc', item.slug);
	window.history.replaceState({}, '', url);

	try {
		const branch = encodeURIComponent(state.repository.default_branch);
		const path = item.path.split('/').map(encodeURIComponent).join('/');
		const file = await getJson(`${REPOSITORY_API}/contents/${path}?ref=${branch}`);
		if (file.encoding !== 'base64' || typeof file.content !== 'string') {
			throw new Error('GitHub did not return a base64 file payload.');
		}

		const markdown = decodeBase64(file.content);
		const response = await fetch(`${API}/markdown`, {
			method: 'POST',
			headers: {
				Accept: 'text/html',
				'Content-Type': 'application/json',
				'X-GitHub-Api-Version': '2026-03-10',
			},
			body: JSON.stringify({
				text: markdown,
				mode: 'gfm',
				context: `${OWNER}/${REPOSITORY}`,
			}),
		});

		if (!response.ok) {
			throw new Error(`GitHub Markdown API returned ${response.status}.`);
		}

		// GitHub's Markdown API returns sanitized HTML for the public Markdown source.
		elements.article.innerHTML = await response.text();
		const sourceBase = `https://github.com/${OWNER}/${REPOSITORY}/blob/${state.repository.default_branch}/${item.path}`;
		const imageBase = `https://raw.githubusercontent.com/${OWNER}/${REPOSITORY}/${state.repository.default_branch}/${item.path}`;
		for (const link of elements.article.querySelectorAll('a[href]')) {
			const href = link.getAttribute('href') || '';
			if (!href || href.startsWith('#') || /^(mailto|tel):/i.test(href)) continue;
			link.href = new URL(href, sourceBase).href;
			if (/^https?:\/\//i.test(link.href)) {
				link.target = '_blank';
				link.rel = 'noopener noreferrer';
			}
		}
		for (const image of elements.article.querySelectorAll('img[src]')) {
			const source = image.getAttribute('src') || '';
			if (source && !/^(data:|https?:\/\/)/i.test(source)) {
				image.src = new URL(source, imageBase).href;
			}
			image.loading = 'lazy';
			image.decoding = 'async';
		}
	} catch (error) {
		console.error(error);
		const message = document.createElement('p');
		message.textContent = text.documentError;
		const source = document.createElement('a');
		source.href = `https://github.com/${OWNER}/${REPOSITORY}/blob/${state.repository.default_branch}/${item.path}`;
		source.textContent = text.openSource;
		source.target = '_blank';
		source.rel = 'noopener noreferrer';
		elements.article.replaceChildren(message, source);
	}
}

function showNavigationError() {
	const message = document.createElement('p');
	message.textContent = copy().docsError;
	const link = document.createElement('a');
	link.href = `https://github.com/${OWNER}/${REPOSITORY}/tree/main/docs`;
	link.textContent = 'GitHub · docs';
	link.target = '_blank';
	link.rel = 'noopener noreferrer';
	elements.navigation.replaceChildren(message, link);
}

function bindControls() {
	for (const link of document.querySelectorAll('[data-language]')) {
		link.addEventListener('click', async (event) => {
			event.preventDefault();
			state.language = link.dataset.language;
			setLanguageText();
			try {
				await loadNavigation();
			} catch (error) {
				console.error(error);
				showNavigationError();
			}
		});
	}

	elements.navigation.addEventListener('click', (event) => {
		const link = event.target.closest('a[data-document]');
		if (!link) return;
		event.preventDefault();
		void loadDocument({
			slug: link.dataset.document,
			path: link.dataset.path,
		});
	});
}

async function initialize() {
	setLanguageText();
	bindControls();

	try {
		await loadRepositoryMetadata();
		await loadNavigation();
	} catch (error) {
		console.error(error);
		elements.apiStatus.textContent = copy().unavailableApi;
		showNavigationError();
	}
}

void initialize();
