function Home(){
    return(
        <div>
            <div className="me">
          <img src="/images/pan.png" />
          <div style={{ textAlign: 'left', margin: '0 0 0 100px' }}>
            <div style={{ width: '100%', fontSize: 0 }}>
              <div
                style={{
                  fontSize: '36px',
                  fontWeight: 'bolder',
                  display: 'inline-block',
                  borderRadius: '12px',
                  marginRight: '10px',
                }}
              >
                潘神
              </div>
              <div
                style={{
                  fontSize: '36px',
                  padding: '4px 14px 6px 14px',
                  fontWeight: 'bolder',
                  display: 'inline-block',
                  borderRadius: '12px',
                  backgroundColor: '#d80000',
                  color: 'white',
                }}
              >
                Pan
              </div>
            </div>
            <div
              style={{display: 'block', fontWeight: 'bold', fontFamily: '微软雅黑', lineHeight: '30px', letterSpacing: '4px', marginTop: '30px'}}>
              一个特立独行的人，神话学家/程序员/作家/影评人。<br />
              在这里你能看到我写的小说、开发的游戏，以及其它奇奇怪怪的艺术品。
            </div>
            <div
              style={{fontWeight: 'bold', lineHeight: '28px', letterSpacing: '2px', marginTop: '10px'}}>
              A maverick, Mythologist / Programmer / Writer / Film critic.<br />
              You can see my novels, games, and other weird artworks in here.
            </div>
            <div className="contact">
              联系我&nbsp;&nbsp;Contact Me
            </div>
          </div>
        </div>

        <div className="album">
          <img className="albImg" src="/images/home_the_formatory.png" />
          <div className="albTxt">
            站长开发的游戏《逃离感化院》<br />
            正在Steam上热售
          </div>
        </div>

        <div className="album">
          <div className="albTxt">
            全世界神话融为一体的宏大史诗<br />
            浪漫、悲观、神秘与恐怖的摩耶幻世
          </div>
          <img className="albImg" src="/images/home_theogony.png" />
        </div>

        <div className="album">
          <img className="albImg" src="/images/home_bounda2.png" />
          <div className="albTxt">休闲物理游戏《Bounda》</div>
        </div>

        <div className="album">
          <img className="albImg" src="/images/home_chickFly.png" />
          <div className="albTxt">
            体感游戏《小鸡快飞》<br />
            挑战一下你能飞多远
          </div>
        </div>

        <div className="album">
          <div className="albTxt">
            赫卡特博物馆<br />
            新锐艺术家的聚集地
          </div>
          <img className="albImg" src="/images/home_museum.png" />
        </div>

        <footer style={{ textAlign: 'center', margin: '60px 0 0px 0' }}>
          © 2023 潘神
        </footer>
        </div>
    );
}

export default Home;