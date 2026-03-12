import { loadEntries } from './storage';

export function getRecentEntries(days = 30) {
  const all = loadEntries();
  if (!all.length) return [];
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - days);
  return all.filter((e) => {
    if (!e.date) return false;
    const d = new Date(e.date);
    return d >= cutoff;
  });
}

export function generateRuleBasedInsights(entries) {
  if (!entries.length) {
    return {
      summary:
        'Log a few days of symptoms to see gentle insights about your patterns.',
      flags: [],
      doctorQuestions: [],
      tip: 'Try to log at roughly the same time each day so patterns are easier to spot.',
      severityLabel: 'none'
    };
  }

  const withPain = entries.filter((e) => (e.intensity || 0) > 0);
  const highPain = entries.filter((e) => (e.intensity || 0) >= 7);
  const pelvicPain = entries.filter(
    (e) => Array.isArray(e.painLocations) && e.painLocations.includes('pelvis')
  );
  const fatigue = entries.filter((e) => (e.energy || 0) <= 3);
  const heavyBleeding = entries.filter((e) => e.bleeding === 'heavy');

  const avgPain =
    withPain.reduce((sum, e) => sum + (e.intensity || 0), 0) /
    (withPain.length || 1);

  const flags = [];
  const doctorQuestions = [];
  let tip =
    'You know your body best. Use these notes as a starting point when you feel ready to talk to a health worker.';
  let severityLabel = 'mild';

  if (highPain.length >= 3 && pelvicPain.length >= 3 && fatigue.length >= 3) {
    flags.push(
      'Several days with strong pain (7/10 or more), pelvic pain, and low energy.'
    );
    doctorQuestions.push(
      'Could my symptoms be related to endometriosis or another pelvic condition?',
      'What tests or next steps would you recommend to understand this pain?',
      'Are there options to manage my pain that are safe for me?'
    );
    tip =
      'If it feels safe, consider booking an appointment at a gynaecology clinic and bringing a trusted friend or family member for support.';
    severityLabel = 'high';
  } else if (avgPain >= 5) {
    flags.push('Your average pain level has been moderate to high in recent days.');
    doctorQuestions.push(
      'Is it normal to have this level of pain so often?',
      'What signs should make me seek urgent care?'
    );
    severityLabel = 'moderate';
  } else {
    flags.push('Pain levels have been mostly low to moderate in your recent logs.');
    severityLabel = 'low';
  }

  if (heavyBleeding.length >= 2) {
    flags.push('You have recorded heavy bleeding on multiple days.');
    doctorQuestions.push(
      'Is the amount of bleeding I have described normal for a period?',
      'Should we check for anaemia or other causes of heavy bleeding?'
    );
  }

  const summaryParts = [];
  if (severityLabel === 'high') {
    summaryParts.push(
      'Your recent patterns suggest frequent strong pain and fatigue that may be affecting daily life.'
    );
  } else if (severityLabel === 'moderate') {
    summaryParts.push(
      'Your logs show ongoing pain that may be worth discussing with a health worker.'
    );
  } else if (severityLabel === 'low') {
    summaryParts.push(
      'Your logs show mostly low to moderate pain, which is still important to track.'
    );
  }

  if (pelvicPain.length) {
    summaryParts.push(
      'Pelvic pain can be related to endometriosis or other conditions and is not something you just have to “push through”.'
    );
  }

  if (!doctorQuestions.length) {
    doctorQuestions.push(
      'Based on this symptom history, what do you think could be going on?',
      'How can I manage this pain safely at home while we look for answers?'
    );
  }

  return {
    summary: summaryParts.join(' '),
    flags,
    doctorQuestions,
    tip,
    severityLabel
  };
}

