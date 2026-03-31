import { CSSProperties, useState } from 'react';

import { Article } from './components/article/Article';
import { ArticleParamsForm } from './components/article-params-form/ArticleParamsForm';
import {
	defaultArticleState,
	type ArticleStateType,
} from './constants/articleProps';
import styles from './styles/index.module.scss';

const pageStateToCssProperties = (
	state: ArticleStateType
): CSSProperties =>
	({
		'--font-family': state.fontFamilyOption.value,
		'--font-size': state.fontSizeOption.value,
		'--font-color': state.fontColor.value,
		'--container-width': state.contentWidth.value,
		'--bg-color': state.backgroundColor.value,
	}) as CSSProperties;

export const App = () => {
	const [pageState, setPageState] =
		useState<ArticleStateType>(defaultArticleState);

	return (
		<main className={styles.main} style={pageStateToCssProperties(pageState)}>
			<ArticleParamsForm pageState={pageState} onApply={setPageState} />
			<Article />
		</main>
	);
};
