const Timeline = ({ attributes, }) => {
    const { userName, config } = attributes;
    const { theme, width, height, scrolling } = config;
    const safeTheme = ['dark', 'light'].includes(theme) ? theme : 'dark';
    const url = `https://syndication.twitter.com/srv/timeline-profile/screen-name/${encodeURIComponent(userName || '')}?dnt=false&frame=false&hideBorder=true&showHeader=true&hideFooter=false&lang=en&showReplies=false&theme=${safeTheme}&transparent=false`;


    // eslint-disable-next-line react/no-unknown-property
    return <iframe scrolling={scrolling} frameBorder="0" allowtransparency="true" allowFullScreen className="msfbp-twitter-iframe" style={{ position: 'static', visibility: 'visible', width: `${width}`, height: `${height}`, flexGrow: 1, overflow: "auto" }} title="Twitter Timeline" src={url}></iframe>;
}
export default Timeline;