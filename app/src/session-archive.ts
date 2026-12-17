import {strToU8, zipSync} from 'fflate';
import {exportsFor, type Session} from './core.ts';

export function archiveSessionCsvs(session: Session) {
  const sessionCode = session.id.replace(/[^A-Za-z0-9_-]/g, '_');
  const folder = `${session.mode}-${session.participant}-${sessionCode}`;
  const csvs = exportsFor(session);
  return {
    name: `${folder}.zip`,
    bytes: zipSync({
      [folder]: {
        'session.csv': strToU8(csvs.session),
        'trials.csv': strToU8(csvs.trials),
        'questionnaire.csv': strToU8(csvs.questionnaire),
      },
    }),
  };
}
