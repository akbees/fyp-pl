const Home = () => {
  return (
    <>
      <div className="container">
        <h1>Homepage</h1>
      </div>

      <p className="textCenter">colors</p>
      <div className="container justifyContentCenter">
        <button className="btn primaryColor">Primary Color</button>
        <button className="btn secondaryColor">Secondary Color</button>
        <button className="btn alternateColor">Alternate Color</button>
        <button className="btn successColor">Success</button>
        <button className="btn warningColor">Warning</button>
        <button className="btn criticalColor">Critical</button>
      </div>
      <br />
      <p className="textCenter">background</p>
      <div className="container justifyContentCenter">
        <button className="btn primaryBg">primaryBg</button>
        <button className="btn secondaryBg">SecondaryBg</button>
        <button className="btn alternateBg">AlternateBg</button>

        <button className="btn successBgColor alternateColor">Success</button>
        <button className="btn warningBgColor alternateColor">Warning</button>
        <button className="btn criticalBgColor alternateColor">Critical</button>
      </div>
    </>
  );
};

export default Home;
