// Google Ad Manager IDs. On localhost the site runs in preview mode: banner boxes
// are labelled placeholders and rewarded ads are simulated.
window.BFG_CONFIG = {
    networkId: '23371784599',
    // Enter each ad unit code from Inventory > Ad units. An empty entry shows no ad.
    gamUnits: {
        rewarded: 'quizvexa.com_reward',
        interstitial: 'quizvexa.com_inter',
        anchor: 'quizvexa.com_anchor', // sticks to the bottom of the screen
        bfg_top: 'quizvexa.com_d1',
        bfg_quiz_home: 'quizvexa.com_d2',
        bfg_quiz_start: 'quizvexa.com_d2',
        bfg_result: 'quizvexa.com_d3',
        bfg_content: 'quizvexa.com_d1',
    },
    gtmId: '',          // Google Tag Manager, e.g. 'GTM-XXXXXXX'
};
