# Источники

Всё, на что опираются уроки. Если на чтение есть всего час, начните с первых трёх ссылок.

## Первоисточники DDD

- [Eric Evans, Domain-Driven Design Reference (PDF, 2015)](https://domainlanguage.com/wp-content/uploads/2016/05/DDD_Reference_2015-03.pdf). Это краткие определения всех паттернов от автора DDD. Справочник, а не учебник: по нему удобно сверять формулировки. Особенно полезны разделы Bounded Context, Ubiquitous Language и Context Map.
- [Martin Fowler, Bounded Context](https://martinfowler.com/bliki/BoundedContext.html). Пять минут о том, почему у слов «Customer» и «Product» в разных частях системы разный смысл.
- [Martin Fowler, Ubiquitous Language](https://martinfowler.com/bliki/UbiquitousLanguage.html).
- [Martin Fowler, DDD_Aggregate](https://martinfowler.com/bliki/DDD_Aggregate.html) и [ValueObject](https://martinfowler.com/bliki/ValueObject.html). Тактические блоки DDD (урок 3).
- [Martin Fowler, AnemicDomainModel](https://martinfowler.com/bliki/AnemicDomainModel.html). Почему модель «только с данными» — антипаттерн.
- [DDD Crew, Context Mapping](https://github.com/ddd-crew/context-mapping) и [Core Domain Charts](https://github.com/ddd-crew/core-domain-charts). Шпаргалки по видам отношений между контекстами и по типам поддоменов.

Книги для глубины, если останется время после аттестации: Эванс, «Domain-Driven Design» (2003); Вернон, «Implementing Domain-Driven Design» (2013); Хононов, «Learning Domain-Driven Design» (2021).

## DDD и фронтенд

- [Tomasz Ducin, How Bounded Contexts shape Frontend Architecture (DDD Europe 2026)](https://2026.dddeurope.com/program/how-bounded-contexts-shape-frontend-architecture). Опубликована только аннотация доклада.
- [AWS Prescriptive Guidance, Micro frontends: foundational concepts](https://docs.aws.amazon.com/prescriptive-guidance/latest/micro-frontends-aws/micro-frontend-concepts.html). Micro frontend как bounded context. Это материал вендора, а не стандарт.
- [Feature-Sliced Design: обзор](https://feature-sliced.design/docs/get-started/overview) и [справочник по слоям](https://feature-sliced.design/docs/reference/layers).
- [MobX, Defining data stores](https://mobx.js.org/defining-data-stores.html). Domain stores и отдельный UI store.
- [Sam Newman, Backends For Frontends](https://samnewman.io/patterns/architectural/bff/).

## DDD и ИИ

- [InfoQ: Eric Evans Encourages DDD Practitioners to Experiment with LLMs (2024)](https://www.infoq.com/news/2024/03/Evans-ddd-experiment-llm/) и доклад Эванса [«Are LLMs the end of DDD or our latest tool?»](https://2024.dddeurope.com/program/ddd-and-llms).
- [Anthropic, Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents).
- [Birgitta Böckeler, Context Engineering for Coding Agents](https://martinfowler.com/articles/exploring-gen-ai/context-engineering-coding-agents.html) и [Harness engineering for coding agent users](https://martinfowler.com/articles/harness-engineering.html).
- [Thoughtworks Radar: AI-friendly code design](https://www.thoughtworks.com/radar/techniques/ai-friendly-code-design) и [Modularity, mortality and the importance of skin in the game](https://www.thoughtworks.com/insights/blog/architecture/modularity-mortality-importance-skin-game).
- [Eisenreich и др., Automating Domain-Driven Design: Experience with a Prompting Framework (arXiv, 2026)](https://arxiv.org/abs/2603.26244).
- [Chris Richardson о пересечении DDD и LLM](https://microservices.io/post/architecture/2024/03/23/exploreddd-intersection-ddd-llms.html).
- [AGENTS.md](https://agents.md/). Открытый формат инструкций для агентов, пишущих код.
- Программа DDD Europe: [My AI Learning Journey (2025)](https://2025.dddeurope.com/program/my-ai-learning-journey/), [Accelerate your Strategic Design with LLMs (2026)](https://2026.dddeurope.com/program/accelerate-your-strategic-design-with-llms/), [The Curse of Unbounded Contexts (2026)](https://2026.dddeurope.com/program/the-curse-of-unbounded-contexts-using-domains-as-llm-consumers).
