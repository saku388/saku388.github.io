const names = document.querySelectorAll('.name');
names.forEach(n => { n.textContent = profile.name[0]; n.dataset.j = profile.name[1] });
let ja = false;
try { ja = localStorage.getItem('locale') === 'ja' } catch { }
const lang = document.querySelector('#lang');
const labels = [...document.querySelectorAll('[data-j]')].map(e => [e, e.innerHTML]);
function render() {
    document.documentElement.lang = ja ? 'ja' : 'en';
    const tr = x => Array.isArray(x) ? x[+ja] : x;
    labels.forEach(([e, en]) => e.innerHTML = ja ? e.dataset.j : en);
    lang.textContent = ja ? '日本語 / EN' : 'EN / 日本語';
    document.title = tr(profile.name) + ' — Astrophysics';
    const contact = document.querySelector('#contact');
    contact.replaceChildren();
    if (profile.email) add(contact, 'span', profile.email);
    else add(contact, 'span', ['Email · To be added', 'メールアドレス · 掲載準備中']);
    function add(parent, tag, value, href) {
        const el = document.createElement(tag); el.textContent = tr(value); if (href) el.href = href; parent.append(el); return el
    }
    for (const page of ['meetings', 'papers']) {

        const list = document.querySelector('#' + page + ' .list');

        // 言語切り替え前の開閉状態を保存
        const previousGroups = [...list.querySelectorAll('.year-group')];
        const openedYears = new Set(
            previousGroups.filter(el => el.open).map(el => el.dataset.year)
        );

        list.replaceChildren();

        const meetings = page === 'meetings';

        const entries = [...profile[page]].sort(
            (a, b) => String(b.date).localeCompare(String(a.date))
        );

        if (!entries.length) {
            add(list, 'p', meetings
                ? ['No meetings listed yet.', '研究会・学会の記録は掲載準備中です。']
                : ['No publications listed yet.', '論文情報は掲載準備中です。']
            );
            continue;
        }

        // 各研究実績を表示する関数
        function renderItem(parent, item) {

            const row = add(parent, 'article', '');

            add(row, 'small',
                item.date + (meetings ? '   /   ' + tr(item.role) : '')
            );

    const validUrl = item.url && /^https?:/.test(item.url);

    const heading = add(row, 'h3', item.title || item.event);

    if (meetings) {

        const info = add(row, 'p', '');

        // 発表タイトルがある場合
        if (item.title && item.event) {

            if (validUrl) {
                const link = add(
                    info, 'a',
                    tr(item.event) + ' ↗',
                    item.url
                );

                link.className = 'meeting-link';
                link.target = '_blank';
                link.rel = 'noopener noreferrer';

            } else {
                add(info, 'span', item.event);
            }

            if (item.venue) {
                info.append(' · ' + tr(item.venue));
            }

        } else {

            // 発表タイトルがない場合は見出しをリンクにする
            if (!item.title && item.event && validUrl) {

                heading.replaceChildren();

                const link = add(
                    heading, 'a',
                    tr(item.event) + ' ↗',
                    item.url
                );

                link.className = 'meeting-link';
                link.target = '_blank';
                link.rel = 'noopener noreferrer';
            }

            if (item.venue) {
                info.textContent = tr(item.venue);
            }
        }

        if (!info.textContent) {
            info.remove();
        }

    } else {

        add(row, 'p',
            [item.authors, item.journal]
                .filter(Boolean)
                .map(tr)
                .join(' · ')
        );

    }

            if (item.pdf) {
                const pdfLink = add(row, 'a',
                    ['Slides (PDF) ↗', '発表資料 (PDF) ↗'],
                    item.pdf
                );

                pdfLink.target = '_blank';
                pdfLink.rel = 'noopener noreferrer';
            }

            if (item.doi) {
                add(row, 'a', 'DOI ↗',
                    'https://doi.org/' + item.doi
                );
            }

            if (item.arxiv) {
                add(row, 'a', 'arXiv ↗',
                    'https://arxiv.org/abs/' + item.arxiv
                );
            }
        }

        // 研究会・学会のみ年ごとに分類
        if (meetings) {

            const groups = new Map();

            for (const item of entries) {

                const year = String(item.date).match(/\d{4}/)?.[0]
                    || 'Other';

                if (!groups.has(year)) {
                    groups.set(year, []);
                }

                groups.get(year).push(item);
            }

            let index = 0;

            for (const [year, items] of groups) {

                const details = document.createElement('details');
                details.className = 'year-group';
                details.dataset.year = year;

                details.open = previousGroups.length
                    ? openedYears.has(year)
                    : index === 0;

                const summary = document.createElement('summary');

                const yearLabel = document.createElement('span');
                yearLabel.className = 'year-label';
                yearLabel.textContent = year === 'Other'
                    ? (ja ? 'その他' : 'Other')
                    : year;

                const count = document.createElement('span');
                count.className = 'year-count';
                count.textContent = ja
                    ? `${items.length}件`
                    : `${items.length} ${items.length === 1 ? 'entry' : 'entries'}`;

                summary.append(yearLabel, count);
                details.append(summary);

                const content = document.createElement('div');
                content.className = 'year-content';

                items.forEach(item => renderItem(content, item));

                details.append(content);
                list.append(details);

                index++;
            }

        } else {

            // 論文は従来通りすべて表示
            entries.forEach(item => renderItem(list, item));

        }
    }
}
lang.onclick = () => { ja = !ja; try { localStorage.setItem('locale', ja ? 'ja' : 'en') } catch { } render() };
render();

// Photography
const photoItems = document.querySelectorAll(
    '#photos .grid figure'
);

const moreButton = document.querySelector('#view-more');

const initialCount = 6;
const additionalCount = 6;

let visibleCount = initialCount;

function updatePhotos() {

    photoItems.forEach((photo, index) => {
        photo.hidden = index >= visibleCount;
    });

    moreButton.hidden = photoItems.length <= initialCount;

    if (visibleCount >= photoItems.length) {
        moreButton.textContent = ja
            ? '閉じる ↑'
            : 'View less ↑';
    } else {
        moreButton.textContent = ja
            ? 'もっと見る ↓'
            : 'View more ↓';
    }
}

moreButton.addEventListener('click', () => {

    if (visibleCount >= photoItems.length) {

        visibleCount = initialCount;
        updatePhotos();

        document.querySelector('#photos').scrollIntoView({
            behavior: 'smooth'
        });

    } else {

        visibleCount += additionalCount;
        updatePhotos();

    }
});

lang.addEventListener('click', updatePhotos);

updatePhotos();