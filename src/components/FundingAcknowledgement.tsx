import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';

// The standard funding acknowledgement. The funding paragraph reproduces the
// text given in article 6.1 with the project name filled in. The website
// disclaimer expresses the article’s separate requirement on authors’ views
// and liability. The grant agreement number belongs to
// ELIAS, the parent Horizon Europe project, and is always attributed to
// ELIAS. The August and November news posts also carry the acknowledgement
// inline. The site footer carries both prescribed statements, below the
// European Union emblem and the ELIAS project logo (see the footer in
// docusaurus.config.ts).
export default function FundingAcknowledgement(): ReactNode {
  return (
    <p>
      <em>
        The GUARDIAN project has indirectly received funding from the European
        Union’s Horizon Europe research and innovation action programme, via the{' '}
        <Link to="https://elias-ai.eu/opportunities/elias-2nd-open-call/">
          ELIAS – Open Call #2
        </Link>{' '}
        issued and executed under the ELIAS project (Grant Agreement no.
        101120237). Views and opinions expressed are however those of the
        author(s) only and do not necessarily reflect those of the European
        Union. Neither the European Union nor the granting authority can be held
        responsible for them. This website reflects only the authors’ views; the
        European Commission and the ELIAS Consortium are not liable for any use
        that may be made of the information contained therein.
      </em>
    </p>
  );
}
