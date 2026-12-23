import type * as prismic from "@prismicio/client";

type Simplify<T> = { [KeyType in keyof T]: T[KeyType] };


type PickContentRelationshipFieldData<
	TRelationship extends prismic.CustomTypeModelFetchCustomTypeLevel1 | prismic.CustomTypeModelFetchCustomTypeLevel2 | prismic.CustomTypeModelFetchGroupLevel1 | prismic.CustomTypeModelFetchGroupLevel2,
	TData extends Record<string, prismic.AnyRegularField | prismic.GroupField | prismic.NestedGroupField | prismic.SliceZone>,
	TLang extends string
> = |
	// Content relationship fields
	{
		[TSubRelationship in Extract<
			TRelationship["fields"][number], prismic.CustomTypeModelFetchContentRelationshipLevel1
		> as TSubRelationship["id"]]:
			ContentRelationshipFieldWithData<TSubRelationship["customtypes"], TLang>;
	} &
	// Group
	{
		[TGroup in Extract<
			TRelationship["fields"][number], prismic.CustomTypeModelFetchGroupLevel1 | prismic.CustomTypeModelFetchGroupLevel2
		> as TGroup["id"]]:
			TData[TGroup["id"]] extends prismic.GroupField<infer TGroupData>
				? prismic.GroupField<PickContentRelationshipFieldData<TGroup, TGroupData, TLang>>
				: never
	} &
	// Other fields
	{
		[TFieldKey in Extract<TRelationship["fields"][number], string>]:
			TFieldKey extends keyof TData ? TData[TFieldKey] : never;
	};

type ContentRelationshipFieldWithData<
	TCustomType extends readonly (prismic.CustomTypeModelFetchCustomTypeLevel1 | string)[] | readonly (prismic.CustomTypeModelFetchCustomTypeLevel2 | string)[],
	TLang extends string = string
> = {
	[ID in Exclude<TCustomType[number], string>["id"]]:
		prismic.ContentRelationshipField<
			ID,
			TLang,
			PickContentRelationshipFieldData<
				Extract<TCustomType[number], { id: ID }>,
				Extract<prismic.Content.AllDocumentTypes, { type: ID }>["data"],
				TLang
			>
		>
}[Exclude<TCustomType[number], string>["id"]];

type AboutPageDocumentDataSlicesSlice = SkillsSliceSlice | MarqueeSliceSlice | ProjectsFeedSliceSlice | IntroductionSliceSlice | PromoteSliceSlice

/**
 * Content for À propos documents
 */
interface AboutPageDocumentData {
	/**
	 * Titre field in *À propos*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Titre de la page, lu par Google et les lecteurs d'écran
	 * - **API ID Path**: about_page.title
	 * - **Tab**: En-tête
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Présentation field in *À propos*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Parcours, types de projets, façon de travailler
	 * - **API ID Path**: about_page.excerpt
	 * - **Tab**: En-tête
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	excerpt: prismic.RichTextField;
	
	/**
	 * Accroche field in *À propos*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Phrase affichée en grand
	 * - **API ID Path**: about_page.content
	 * - **Tab**: En-tête
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	content: prismic.RichTextField;
	
	/**
	 * Image de repli pour les partages field in *À propos*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: Utilisée si l'onglet SEO n'a pas d'image
	 * - **API ID Path**: about_page.main_media
	 * - **Tab**: En-tête
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	main_media: prismic.ImageField<never>;/**
	 * Slice Zone field in *À propos*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: about_page.slices[]
	 * - **Tab**: Sections
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<AboutPageDocumentDataSlicesSlice>;/**
	 * Titre Google field in *À propos*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Titre affiché dans Google et l'onglet, 45 caractères max (« | Hugo Tomasi » est ajouté)
	 * - **API ID Path**: about_page.meta_title
	 * - **Tab**: SEO
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Description Google field in *À propos*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Résumé affiché dans Google et les partages, 150 caractères max
	 * - **API ID Path**: about_page.meta_description
	 * - **Tab**: SEO
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Image de partage field in *À propos*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: 1200 × 630 px. Vide : l'image principale, sinon celle du site
	 * - **API ID Path**: about_page.meta_image
	 * - **Tab**: SEO
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * À propos document from Prismic
 *
 * - **API ID**: `about_page`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type AboutPageDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<AboutPageDocumentData>, "about_page", Lang>;

type HomePageDocumentDataSlicesSlice = SkillsSliceSlice | ProjectsFeedSliceSlice | MarqueeSliceSlice | IntroductionSliceSlice | ProjectPushSliceSlice

/**
 * Content for Accueil documents
 */
interface HomePageDocumentData {
	/**
	 * Nom affiché field in *Accueil*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Titre principal de la page, lu par Google
	 * - **API ID Path**: home_page.title
	 * - **Tab**: En-tête
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Accroche field in *Accueil*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Métier et spécialités en une phrase
	 * - **API ID Path**: home_page.subtitle
	 * - **Tab**: En-tête
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	subtitle: prismic.KeyTextField;
	
	/**
	 * Image du showreel field in *Accueil*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: Affichée avant le lancement de la vidéo, ou à sa place s'il n'y en a pas
	 * - **API ID Path**: home_page.image
	 * - **Tab**: En-tête
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Showreel field in *Accueil*
	 *
	 * - **Field Type**: Embed
	 * - **Placeholder**: Lien YouTube ou Vimeo
	 * - **API ID Path**: home_page.embed_video
	 * - **Tab**: En-tête
	 * - **Documentation**: https://prismic.io/docs/fields/embed
	 */
	embed_video: prismic.EmbedField
	
	/**
	 * Disponibilité field in *Accueil*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Ex. Disponible en freelance
	 * - **API ID Path**: home_page.sub_section_title
	 * - **Tab**: En-tête
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	sub_section_title: prismic.KeyTextField;
	
	/**
	 * Présentation courte field in *Accueil*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Une ou deux phrases, avec un lien vers la page À propos
	 * - **API ID Path**: home_page.sub_section_content
	 * - **Tab**: En-tête
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	sub_section_content: prismic.RichTextField;
	
	/**
	 * Texte secondaire field in *Accueil*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Ex. les lieux où les projets ont été montrés
	 * - **API ID Path**: home_page.sub_section_aside
	 * - **Tab**: En-tête
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	sub_section_aside: prismic.RichTextField;/**
	 * Slice Zone field in *Accueil*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: home_page.slices[]
	 * - **Tab**: Sections
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<HomePageDocumentDataSlicesSlice>;/**
	 * Titre Google field in *Accueil*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Titre affiché dans Google et l'onglet, 45 caractères max (« | Hugo Tomasi » est ajouté)
	 * - **API ID Path**: home_page.meta_title
	 * - **Tab**: SEO
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Description Google field in *Accueil*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Résumé affiché dans Google et les partages, 150 caractères max
	 * - **API ID Path**: home_page.meta_description
	 * - **Tab**: SEO
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Image de partage field in *Accueil*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: 1200 × 630 px. Vide : l'image principale, sinon celle du site
	 * - **API ID Path**: home_page.meta_image
	 * - **Tab**: SEO
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * Accueil document from Prismic
 *
 * - **API ID**: `home_page`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type HomePageDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<HomePageDocumentData>, "home_page", Lang>;

/**
 * Item in *Menu → Liens*
 */
export interface MenuDocumentDataLinksItem {
	/**
	 * Libellé field in *Menu → Liens*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Texte affiché dans le menu
	 * - **API ID Path**: menu.links[].label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	label: prismic.KeyTextField;
	
	/**
	 * Page field in *Menu → Liens*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: menu.links[].link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Content for Menu documents
 */
interface MenuDocumentData {
	/**
	 * Liens field in *Menu*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: menu.links[]
	 * - **Tab**: Menu
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	links: prismic.GroupField<Simplify<MenuDocumentDataLinksItem>>;
}

/**
 * Menu document from Prismic
 *
 * - **API ID**: `menu`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type MenuDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<MenuDocumentData>, "menu", Lang>;

type ProjectListingPageDocumentDataSlicesSlice = never

/**
 * Content for Liste des projets documents
 */
interface ProjectListingPageDocumentData {
	/**
	 * Titre field in *Liste des projets*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Titre affiché en haut de la page
	 * - **API ID Path**: project_listing_page.title
	 * - **Tab**: Contenu
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Description de repli field in *Liste des projets*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Utilisée si l'onglet SEO n'a pas de description
	 * - **API ID Path**: project_listing_page.excerpt
	 * - **Tab**: Contenu
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	excerpt: prismic.RichTextField;
	
	/**
	 * Slice Zone field in *Liste des projets*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: project_listing_page.slices[]
	 * - **Tab**: Contenu
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<ProjectListingPageDocumentDataSlicesSlice>;/**
	 * Titre Google field in *Liste des projets*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Titre affiché dans Google et l'onglet, 45 caractères max (« | Hugo Tomasi » est ajouté)
	 * - **API ID Path**: project_listing_page.meta_title
	 * - **Tab**: SEO
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Description Google field in *Liste des projets*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Résumé affiché dans Google et les partages, 150 caractères max
	 * - **API ID Path**: project_listing_page.meta_description
	 * - **Tab**: SEO
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Image de partage field in *Liste des projets*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: 1200 × 630 px. Vide : l'image principale, sinon celle du site
	 * - **API ID Path**: project_listing_page.meta_image
	 * - **Tab**: SEO
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * Liste des projets document from Prismic
 *
 * - **API ID**: `project_listing_page`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type ProjectListingPageDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<ProjectListingPageDocumentData>, "project_listing_page", Lang>;

type ProjectPageDocumentDataSlicesSlice = PromoteSliceSlice | MediaSliceSlice | MarqueeSliceSlice

/**
 * Content for Projet documents
 */
interface ProjectPageDocumentData {
	/**
	 * Titre field in *Projet*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Nom du projet
	 * - **API ID Path**: project_page.title
	 * - **Tab**: Contenu
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Image principale field in *Projet*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: Vignette du projet et image avant la vidéo, format 16:9
	 * - **API ID Path**: project_page.main_media
	 * - **Tab**: Contenu
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	main_media: prismic.ImageField<never>;
	
	/**
	 * Résumé field in *Projet*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Texte qui contextualise le projet.
	 * - **API ID Path**: project_page.excerpt
	 * - **Tab**: Contenu
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	excerpt: prismic.RichTextField;
	
	/**
	 * Description field in *Projet*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Texte complémentaire sur le projet
	 * - **API ID Path**: project_page.content
	 * - **Tab**: Contenu
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	content: prismic.RichTextField;
	
	/**
	 * Slice Zone field in *Projet*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: project_page.slices[]
	 * - **Tab**: Contenu
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<ProjectPageDocumentDataSlicesSlice>;/**
	 * Vidéo principale field in *Projet*
	 *
	 * - **Field Type**: Embed
	 * - **Placeholder**: Lien YouTube ou Vimeo
	 * - **API ID Path**: project_page.embed
	 * - **Tab**: Vidéo
	 * - **Documentation**: https://prismic.io/docs/fields/embed
	 */
	embed: prismic.EmbedField
	
	/**
	 * Mise en ligne de la vidéo field in *Projet*
	 *
	 * - **Field Type**: Date
	 * - **Placeholder**: Date affichée sur YouTube ou Vimeo, demandée par Google
	 * - **API ID Path**: project_page.video_upload_date
	 * - **Tab**: Vidéo
	 * - **Documentation**: https://prismic.io/docs/fields/date
	 */
	video_upload_date: prismic.DateField;/**
	 * Date de réalisation field in *Projet*
	 *
	 * - **Field Type**: Date
	 * - **Placeholder**: Classe les projets, du plus récent au plus ancien
	 * - **API ID Path**: project_page.creation_date
	 * - **Tab**: Fiche technique
	 * - **Documentation**: https://prismic.io/docs/fields/date
	 */
	creation_date: prismic.DateField;
	
	/**
	 * Client field in *Projet*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Ex. Salomon
	 * - **API ID Path**: project_page.client
	 * - **Tab**: Fiche technique
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	client: prismic.KeyTextField;
	
	/**
	 * Agence field in *Projet*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Vide si le projet est en direct
	 * - **API ID Path**: project_page.agency_name
	 * - **Tab**: Fiche technique
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	agency_name: prismic.KeyTextField;
	
	/**
	 * Site de l'agence field in *Projet*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: project_page.agency_link
	 * - **Tab**: Fiche technique
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	agency_link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Lieu field in *Projet*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Où le projet a été montré. Ex. Stockholm
	 * - **API ID Path**: project_page.location
	 * - **Tab**: Fiche technique
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	location: prismic.KeyTextField;
	
	/**
	 * Rôle de Hugo field in *Projet*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Ex. Réalisation, animation 3D, montage
	 * - **API ID Path**: project_page.role
	 * - **Tab**: Fiche technique
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	role: prismic.KeyTextField;/**
	 * Titre Google field in *Projet*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Titre affiché dans Google et l'onglet, 45 caractères max (« | Hugo Tomasi » est ajouté)
	 * - **API ID Path**: project_page.meta_title
	 * - **Tab**: SEO
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Description Google field in *Projet*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Résumé affiché dans Google et les partages, 150 caractères max
	 * - **API ID Path**: project_page.meta_description
	 * - **Tab**: SEO
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Image de partage field in *Projet*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: 1200 × 630 px. Vide : l'image principale, sinon celle du site
	 * - **API ID Path**: project_page.meta_image
	 * - **Tab**: SEO
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * Projet document from Prismic
 *
 * - **API ID**: `project_page`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type ProjectPageDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<ProjectPageDocumentData>, "project_page", Lang>;

/**
 * Item in *Réglages du site → Compétences*
 */
export interface SettingDocumentDataPublisherSkillsItem {
	/**
	 * Compétence field in *Réglages du site → Compétences*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Ex. Mapping vidéo
	 * - **API ID Path**: setting.publisher_skills[].name
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	name: prismic.KeyTextField;
}

/**
 * Item in *Réglages du site → Réseaux*
 */
export interface SettingDocumentDataPublisherSocialsItem {
	/**
	 * Lien du profil field in *Réglages du site → Réseaux*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: setting.publisher_socials[].link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Content for Réglages du site documents
 */
interface SettingDocumentData {
	/**
	 * Description du site field in *Réglages du site*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Utilisée par Google, les IA et les pages sans description
	 * - **API ID Path**: setting.website_description
	 * - **Tab**: Site
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	website_description: prismic.KeyTextField;
	
	/**
	 * Logo field in *Réglages du site*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: Transmis à Google, pas affiché sur le site
	 * - **API ID Path**: setting.website_logo
	 * - **Tab**: Site
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	website_logo: prismic.ImageField<never>;/**
	 * Nom field in *Réglages du site*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Prénom et nom
	 * - **API ID Path**: setting.publisher_name
	 * - **Tab**: Hugo
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	publisher_name: prismic.KeyTextField;
	
	/**
	 * Présentation field in *Réglages du site*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Une phrase : métier, spécialités, ville
	 * - **API ID Path**: setting.publisher_description
	 * - **Tab**: Hugo
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	publisher_description: prismic.KeyTextField;
	
	/**
	 * Métier field in *Réglages du site*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Ex. Motion designer et réalisateur 3D
	 * - **API ID Path**: setting.publisher_job_title
	 * - **Tab**: Hugo
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	publisher_job_title: prismic.KeyTextField;
	
	/**
	 * Portrait field in *Réglages du site*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: Transmis à Google, pas affiché sur le site
	 * - **API ID Path**: setting.publisher_image
	 * - **Tab**: Hugo
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	publisher_image: prismic.ImageField<never>;
	
	/**
	 * Ville field in *Réglages du site*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: setting.publisher_city
	 * - **Tab**: Hugo
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	publisher_city: prismic.KeyTextField;
	
	/**
	 * Pays field in *Réglages du site*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Code à deux lettres. Ex. FR
	 * - **API ID Path**: setting.publisher_country
	 * - **Tab**: Hugo
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	publisher_country: prismic.KeyTextField;
	
	/**
	 * Compétences field in *Réglages du site*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: setting.publisher_skills[]
	 * - **Tab**: Hugo
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	publisher_skills: prismic.GroupField<Simplify<SettingDocumentDataPublisherSkillsItem>>;/**
	 * Email field in *Réglages du site*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: setting.publisher_email
	 * - **Tab**: Contact et réseaux
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	publisher_email: prismic.KeyTextField;
	
	/**
	 * Réseaux field in *Réglages du site*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: setting.publisher_socials[]
	 * - **Tab**: Contact et réseaux
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	publisher_socials: prismic.GroupField<Simplify<SettingDocumentDataPublisherSocialsItem>>;/**
	 * Nom field in *Réglages du site*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Personne qui a conçu le site
	 * - **API ID Path**: setting.creator_name
	 * - **Tab**: Crédit du site
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	creator_name: prismic.KeyTextField;
	
	/**
	 * Métier field in *Réglages du site*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: setting.creator_job_title
	 * - **Tab**: Crédit du site
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	creator_job_title: prismic.KeyTextField;
	
	/**
	 * Site field in *Réglages du site*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: setting.creator_link
	 * - **Tab**: Crédit du site
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	creator_link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Réglages du site document from Prismic
 *
 * - **API ID**: `setting`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type SettingDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<SettingDocumentData>, "setting", Lang>;

export type AllDocumentTypes = AboutPageDocument | HomePageDocument | MenuDocument | ProjectListingPageDocument | ProjectPageDocument | SettingDocument;

/**
 * Primary content in *IntroductionSlice → Default → Primary*
 */
export interface IntroductionSliceSliceDefaultPrimary {
	/**
	 * Texte field in *IntroductionSlice → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Chaque [] est remplacé par une image de la liste
	 * - **API ID Path**: introduction_slice.default.primary.content
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	content: prismic.RichTextField;
}

/**
 * Primary content in *IntroductionSlice → Items*
 */
export interface IntroductionSliceSliceDefaultItem {
	/**
	 * Ancien champ, à ne plus remplir field in *IntroductionSlice → Items*
	 *
	 * - **Field Type**: Link to Media
	 * - **Placeholder**: *None*
	 * - **API ID Path**: introduction_slice.items[].medias
	 * - **Documentation**: https://prismic.io/docs/fields/link-to-media
	 */
	medias: prismic.LinkToMediaField<prismic.FieldState, never>;
	
	/**
	 * Image field in *IntroductionSlice → Items*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: Remplace un [] du texte, dans l'ordre
	 * - **API ID Path**: introduction_slice.items[].image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
}

/**
 * Default variation for IntroductionSlice Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type IntroductionSliceSliceDefault = prismic.SharedSliceVariation<"default", Simplify<IntroductionSliceSliceDefaultPrimary>, Simplify<IntroductionSliceSliceDefaultItem>>;

/**
 * Slice variation for *IntroductionSlice*
 */
type IntroductionSliceSliceVariation = IntroductionSliceSliceDefault

/**
 * IntroductionSlice Shared Slice
 *
 * - **API ID**: `introduction_slice`
 * - **Description**: IntroductionSlice
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type IntroductionSliceSlice = prismic.SharedSlice<"introduction_slice", IntroductionSliceSliceVariation>;

/**
 * Primary content in *MarqueeSlice → Default → Primary*
 */
export interface MarqueeSliceSliceDefaultPrimary {
	/**
	 * Titre field in *MarqueeSlice → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Titre de la section
	 * - **API ID Path**: marquee_slice.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
}

/**
 * Primary content in *MarqueeSlice → Items*
 */
export interface MarqueeSliceSliceDefaultItem {
	/**
	 * Ancien champ, à ne plus remplir field in *MarqueeSlice → Items*
	 *
	 * - **Field Type**: Link to Media
	 * - **Placeholder**: *None*
	 * - **API ID Path**: marquee_slice.items[].media
	 * - **Documentation**: https://prismic.io/docs/fields/link-to-media
	 */
	media: prismic.LinkToMediaField<prismic.FieldState, never>;
	
	/**
	 * Image field in *MarqueeSlice → Items*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: marquee_slice.items[].image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
}

/**
 * Default variation for MarqueeSlice Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type MarqueeSliceSliceDefault = prismic.SharedSliceVariation<"default", Simplify<MarqueeSliceSliceDefaultPrimary>, Simplify<MarqueeSliceSliceDefaultItem>>;

/**
 * Slice variation for *MarqueeSlice*
 */
type MarqueeSliceSliceVariation = MarqueeSliceSliceDefault

/**
 * MarqueeSlice Shared Slice
 *
 * - **API ID**: `marquee_slice`
 * - **Description**: MarqueeSlice
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type MarqueeSliceSlice = prismic.SharedSlice<"marquee_slice", MarqueeSliceSliceVariation>;

/**
 * Primary content in *MediaSlice → Default → Primary*
 */
export interface MediaSliceSliceDefaultPrimary {
	/**
	 * Titre field in *MediaSlice → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Facultatif
	 * - **API ID Path**: media_slice.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Texte field in *MediaSlice → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Facultatif, affiché avec les images
	 * - **API ID Path**: media_slice.default.primary.content
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	content: prismic.KeyTextField;
	
	/**
	 * Mise en page field in *MediaSlice → Default → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: default
	 * - **API ID Path**: media_slice.default.primary.layout
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	layout: prismic.SelectField<"default" | "fullwidth" | "centered", "filled">;
	
	/**
	 * Espace autour field in *MediaSlice → Default → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: xs
	 * - **API ID Path**: media_slice.default.primary.spacing
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	spacing: prismic.SelectField<"xs" | "xl" | "xxl" | "none", "filled">;
}

/**
 * Primary content in *MediaSlice → Items*
 */
export interface MediaSliceSliceDefaultItem {
	/**
	 * Image field in *MediaSlice → Items*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: Affichée si le champ vidéo est vide
	 * - **API ID Path**: media_slice.items[].image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Vidéo field in *MediaSlice → Items*
	 *
	 * - **Field Type**: Embed
	 * - **Placeholder**: Lien YouTube ou Vimeo
	 * - **API ID Path**: media_slice.items[].embed_video
	 * - **Documentation**: https://prismic.io/docs/fields/embed
	 */
	embed_video: prismic.EmbedField
}

/**
 * Default variation for MediaSlice Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type MediaSliceSliceDefault = prismic.SharedSliceVariation<"default", Simplify<MediaSliceSliceDefaultPrimary>, Simplify<MediaSliceSliceDefaultItem>>;

/**
 * Slice variation for *MediaSlice*
 */
type MediaSliceSliceVariation = MediaSliceSliceDefault

/**
 * MediaSlice Shared Slice
 *
 * - **API ID**: `media_slice`
 * - **Description**: MediaSlice
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type MediaSliceSlice = prismic.SharedSlice<"media_slice", MediaSliceSliceVariation>;

/**
 * Primary content in *ProjectPushSlice → Default → Primary*
 */
export interface ProjectPushSliceSliceDefaultPrimary {
	/**
	 * Projet mis en avant field in *ProjectPushSlice → Default → Primary*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: project_push_slice.default.primary.project_reference
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	project_reference: prismic.ContentRelationshipField<"project_page">;
}

/**
 * Default variation for ProjectPushSlice Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ProjectPushSliceSliceDefault = prismic.SharedSliceVariation<"default", Simplify<ProjectPushSliceSliceDefaultPrimary>, never>;

/**
 * Slice variation for *ProjectPushSlice*
 */
type ProjectPushSliceSliceVariation = ProjectPushSliceSliceDefault

/**
 * ProjectPushSlice Shared Slice
 *
 * - **API ID**: `project_push_slice`
 * - **Description**: ProjectPushSlice
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ProjectPushSliceSlice = prismic.SharedSlice<"project_push_slice", ProjectPushSliceSliceVariation>;

/**
 * Primary content in *ProjectsFeedSlice → Default → Primary*
 */
export interface ProjectsFeedSliceSliceDefaultPrimary {
	/**
	 * Titre field in *ProjectsFeedSlice → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Ex. Mes derniers projets
	 * - **API ID Path**: projects_feed_slice.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Nombre de projets field in *ProjectsFeedSlice → Default → Primary*
	 *
	 * - **Field Type**: Number
	 * - **Placeholder**: Les plus récents d'abord
	 * - **API ID Path**: projects_feed_slice.default.primary.count
	 * - **Documentation**: https://prismic.io/docs/fields/number
	 */
	count: prismic.NumberField;
}

/**
 * Default variation for ProjectsFeedSlice Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ProjectsFeedSliceSliceDefault = prismic.SharedSliceVariation<"default", Simplify<ProjectsFeedSliceSliceDefaultPrimary>, never>;

/**
 * Slice variation for *ProjectsFeedSlice*
 */
type ProjectsFeedSliceSliceVariation = ProjectsFeedSliceSliceDefault

/**
 * ProjectsFeedSlice Shared Slice
 *
 * - **API ID**: `projects_feed_slice`
 * - **Description**: ProjectsFeedSlice
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ProjectsFeedSliceSlice = prismic.SharedSlice<"projects_feed_slice", ProjectsFeedSliceSliceVariation>;

/**
 * Primary content in *PromoteSlice → Default → Primary*
 */
export interface PromoteSliceSliceDefaultPrimary {
	/**
	 * Titre field in *PromoteSlice → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Ex. Projets marquants
	 * - **API ID Path**: promote_slice.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
}

/**
 * Primary content in *PromoteSlice → Items*
 */
export interface PromoteSliceSliceDefaultItem {
	/**
	 * Nom field in *PromoteSlice → Items*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Nom du projet ou de l'événement
	 * - **API ID Path**: promote_slice.items[].title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Texte field in *PromoteSlice → Items*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Une phrase, affichée au survol
	 * - **API ID Path**: promote_slice.items[].content
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	content: prismic.KeyTextField;
	
	/**
	 * Lieu field in *PromoteSlice → Items*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Ex. Stockholm
	 * - **API ID Path**: promote_slice.items[].place
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	place: prismic.KeyTextField;
	
	/**
	 * Année field in *PromoteSlice → Items*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Ex. 2022
	 * - **API ID Path**: promote_slice.items[].year
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	year: prismic.KeyTextField;
	
	/**
	 * Lien field in *PromoteSlice → Items*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: promote_slice.items[].link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Texte du bouton field in *PromoteSlice → Items*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Vide : « En savoir plus »
	 * - **API ID Path**: promote_slice.items[].link_label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	link_label: prismic.KeyTextField;
}

/**
 * Default variation for PromoteSlice Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type PromoteSliceSliceDefault = prismic.SharedSliceVariation<"default", Simplify<PromoteSliceSliceDefaultPrimary>, Simplify<PromoteSliceSliceDefaultItem>>;

/**
 * Slice variation for *PromoteSlice*
 */
type PromoteSliceSliceVariation = PromoteSliceSliceDefault

/**
 * PromoteSlice Shared Slice
 *
 * - **API ID**: `promote_slice`
 * - **Description**: PromoteSlice
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type PromoteSliceSlice = prismic.SharedSlice<"promote_slice", PromoteSliceSliceVariation>;

/**
 * Primary content in *SkillsSlice → Default → Primary*
 */
export interface SkillsSliceSliceDefaultPrimary {
	/**
	 * Titre field in *SkillsSlice → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Ex. Mes expertises
	 * - **API ID Path**: skills_slice.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
}

/**
 * Primary content in *SkillsSlice → Items*
 */
export interface SkillsSliceSliceDefaultItem {
	/**
	 * Expertise field in *SkillsSlice → Items*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Ex. 3D & publicité
	 * - **API ID Path**: skills_slice.items[].title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Description field in *SkillsSlice → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Une ou deux phrases
	 * - **API ID Path**: skills_slice.items[].content
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	content: prismic.RichTextField;
	
	/**
	 * Titre de l'encart field in *SkillsSlice → Items*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Ex. Ils ont travaillé avec moi
	 * - **API ID Path**: skills_slice.items[].side_title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	side_title: prismic.KeyTextField;
	
	/**
	 * Contenu de l'encart field in *SkillsSlice → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Ex. une liste de clients
	 * - **API ID Path**: skills_slice.items[].side_content
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	side_content: prismic.RichTextField;
}

/**
 * Default variation for SkillsSlice Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type SkillsSliceSliceDefault = prismic.SharedSliceVariation<"default", Simplify<SkillsSliceSliceDefaultPrimary>, Simplify<SkillsSliceSliceDefaultItem>>;

/**
 * Slice variation for *SkillsSlice*
 */
type SkillsSliceSliceVariation = SkillsSliceSliceDefault

/**
 * SkillsSlice Shared Slice
 *
 * - **API ID**: `skills_slice`
 * - **Description**: SkillsSlice
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type SkillsSliceSlice = prismic.SharedSlice<"skills_slice", SkillsSliceSliceVariation>;

declare module "@prismicio/client" {
	interface CreateClient {
		(repositoryNameOrEndpoint: string, options?: prismic.ClientConfig): prismic.Client<AllDocumentTypes>;
	}
	
	interface CreateWriteClient {
		(repositoryNameOrEndpoint: string, options: prismic.WriteClientConfig): prismic.WriteClient<AllDocumentTypes>;
	}
	
	interface CreateMigration {
		(): prismic.Migration<AllDocumentTypes>;
	}
	
	namespace Content {
		export type {
			AboutPageDocument,
			AboutPageDocumentData,
			AboutPageDocumentDataSlicesSlice,
			HomePageDocument,
			HomePageDocumentData,
			HomePageDocumentDataSlicesSlice,
			MenuDocument,
			MenuDocumentData,
			MenuDocumentDataLinksItem,
			ProjectListingPageDocument,
			ProjectListingPageDocumentData,
			ProjectListingPageDocumentDataSlicesSlice,
			ProjectPageDocument,
			ProjectPageDocumentData,
			ProjectPageDocumentDataSlicesSlice,
			SettingDocument,
			SettingDocumentData,
			SettingDocumentDataPublisherSkillsItem,
			SettingDocumentDataPublisherSocialsItem,
			AllDocumentTypes,
			IntroductionSliceSlice,
			IntroductionSliceSliceDefaultPrimary,
			IntroductionSliceSliceDefaultItem,
			IntroductionSliceSliceVariation,
			IntroductionSliceSliceDefault,
			MarqueeSliceSlice,
			MarqueeSliceSliceDefaultPrimary,
			MarqueeSliceSliceDefaultItem,
			MarqueeSliceSliceVariation,
			MarqueeSliceSliceDefault,
			MediaSliceSlice,
			MediaSliceSliceDefaultPrimary,
			MediaSliceSliceDefaultItem,
			MediaSliceSliceVariation,
			MediaSliceSliceDefault,
			ProjectPushSliceSlice,
			ProjectPushSliceSliceDefaultPrimary,
			ProjectPushSliceSliceVariation,
			ProjectPushSliceSliceDefault,
			ProjectsFeedSliceSlice,
			ProjectsFeedSliceSliceDefaultPrimary,
			ProjectsFeedSliceSliceVariation,
			ProjectsFeedSliceSliceDefault,
			PromoteSliceSlice,
			PromoteSliceSliceDefaultPrimary,
			PromoteSliceSliceDefaultItem,
			PromoteSliceSliceVariation,
			PromoteSliceSliceDefault,
			SkillsSliceSlice,
			SkillsSliceSliceDefaultPrimary,
			SkillsSliceSliceDefaultItem,
			SkillsSliceSliceVariation,
			SkillsSliceSliceDefault
		}
	}
}