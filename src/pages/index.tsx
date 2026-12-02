import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import FundingStatus from '@site/src/components/FundingStatus';

import styles from './index.module.css';

const APP_URL = 'https://app.edge-guardian.eu/app';
const DATASET_URL =
  'https://huggingface.co/datasets/ratio1/guardian_second_opinion_ds_1_public';
const STATUS_PATH = '/docs/project/deliverables#where-the-project-stands';

const question =
  'Can an operator rely on a small AI model’s second opinion, and is that second opinion useful enough for the resources it consumes?';

// The test app's own public wording.
const context =
  'GUARDIAN tests small open AI models that run on an ordinary processor, without a graphics card, on two kinds of operational question: whether an alert from a perimeter camera is genuine, and whether an energy forecast is plausible. The model only advises: a person makes every decision.';

function HomepageHeader() {
  return (
    <header className={styles.heroBanner}>
      <div className="container">
        <Heading as="h1" className={styles.heroTitle}>
          GUARDIAN
        </Heading>
        <p className={styles.question}>{question}</p>
        <p className={styles.context}>{context}</p>
        <div className={styles.buttons}>
          <Link
            className={clsx('button button--lg', styles.ctaPrimary)}
            href={APP_URL}>
            Try the test app
          </Link>
          <Link
            className={clsx('button button--lg', styles.ctaSecondary)}
            to={STATUS_PATH}>
            Where the project stands
          </Link>
        </div>
        <p className={styles.small}>
          The test app is a test of a prototype, not advice. It can be offline
          for some hours while a test runs.
        </p>
      </div>
    </header>
  );
}

type CardProps = {
  title: string;
  description: string;
};

const cards: CardProps[] = [
  {
    title: 'What is asked',
    description:
      'For each alert or forecast, the model is asked to choose one of three labels and give a one-sentence reason.',
  },
  {
    title: 'How the test is designed',
    description:
      'The design fixes the wording and settings of every question, keeps the correct answer in a record the model never sees, and counts non-answers. The run plan specifies which questions to repeat. The design adapts section 6.5.2 of ELIAS deliverable D3.3.',
  },
  {
    title: 'What it does not do',
    description:
      'The model controls no live asset, takes no automated enforcement or dispatch action and performs no biometric identification. A person makes every decision.',
  },
];

function HomepageCards() {
  return (
    <section className={styles.cards}>
      <div className="container">
        <div className="row">
          {cards.map((card) => (
            <div key={card.title} className="col col--4">
              <div className={clsx('card', styles.card)}>
                <div className="card__header">
                  <Heading as="h2" className={styles.cardTitle}>
                    {card.title}
                  </Heading>
                </div>
                <div className="card__body">
                  <p>{card.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// The status sits on the grid of the cards: the heading under the first card,
// the text under the other two.
function HomepageProgress() {
  return (
    <section className={styles.progress}>
      <div className="container">
        <div className={styles.progressRule}>
          <div className="row">
            <div className="col col--4">
              <Heading as="h2" className={styles.progressTitle}>
                Where the project stands
              </Heading>
            </div>
            <div className="col col--8">
              <p>
                <strong>
                  On 2 December 2026, the project is in its sixth month.
                </strong>{' '}
                It runs from 1 July to 31 December 2026. A prototype runs small
                open models on a Ratio1 Edge Node, and anyone can put a
                question to it in the <Link href={APP_URL}>test app</Link>. The
                benchmark has not yet been run in scored form, so no benchmark
                result exists yet. Nineteen published alert frames form{' '}
                <Link href={DATASET_URL}>the public dataset</Link>. The{' '}
                <Link to={STATUS_PATH}>Deliverables</Link> page gives the dated
                position of each deliverable, and <Link to="/blog">News</Link>{' '}
                the project’s updates.
              </p>
              <div className={styles.funding}>
                <FundingStatus />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout title="Small AI models as a second opinion" description={context}>
      <HomepageHeader />
      <main>
        <HomepageCards />
        <HomepageProgress />
      </main>
    </Layout>
  );
}
