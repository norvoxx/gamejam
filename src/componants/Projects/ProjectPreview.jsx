export const ProjectPreview = () => {
    return <div className="project-header-description">
        <div>
            <img className="banner" src="https://wallpapercave.com/wp/wp4162201.png"/>
            <div className="header-description">
                <p>Help Madeline survive her inner demons on her journey to the top of Celeste Mountain,
                    in this super-tight platformer from the creators of TowerFall. Brave hundreds of
                    hand-crafted challenges, uncover devious secrets, and piece together the mystery of
                    the mountain.</p>
                <p><strong>Game Jam</strong> : 08/02/2020 (First edition)</p>
                <p><strong>Node Jury</strong> : 10/10</p>
                <p><strong>Classment promo</strong> : <span style={{color: "gold"}}>Winner</span> (1/10)
                </p>
                <p><strong>Langage</strong> : Java</p>
                <p><strong>Licences</strong> : GNU GENERAL PUBLIC LICENSE</p>
                <p><strong>Team</strong> : <span>Mol</span> ,<span>Pawns</span>, <span>Norvoxx</span>
                </p>
            </div>
        </div>
        <div className="tagslist-container">
            <p>List des tags</p>
            <div className="tagslist">
                <p>platformeur</p>
                <p>2d</p>
                <p>Godo java</p>
            </div>
        </div>
    </div>
}