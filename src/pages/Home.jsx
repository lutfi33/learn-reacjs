import '../App'
import '../styles/Home.css'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Contact from '../components/Contact'
import { homeSection } from '../data/HomeSection'

import { coursesSection } from '../data/CoursesSection'
import { tutorsSection, tutorsList } from '../data/TutorsSection'
import { partnersSection, partnersList } from '../data/PartnersSection'
import { contactSection } from '../data/ContactSection'

import Tutors from '../components/Tutors'
import Parners from '../components/Parners'
// Library konversi string html to react
import parse from 'html-react-parser'

function Home() {
    return (
        <>
            <Navbar />
            <div className='wrapper'>
                {/* section home */}
                <section id="home">
                    <img src={homeSection.image} />
                    <div className="kolom">
                        {parse(homeSection.content)}

                    </div>
                </section>

                {/* section courses */}
                <section id="courses">
                    <div className="kolom">
                        {parse(coursesSection.content)}
                    </div>
                    <img src={coursesSection.image} />
                </section>

                {/* section tutors */}
                <section id="tutors">
                    <div className="tengah">
                        <div className="kolom">
                            {parse(tutorsSection.content)}
                        </div>

                        <Tutors tutorsList={tutorsList} />
                    </div>
                </section>

                {/* partners */}
                <section id="partners">
                    <div className="tengah">
                        <div className="kolom">
                            {parse(partnersSection.content)}
                            <Parners partnersList={partnersList}/>
                        </div>
                    </div>
                </section>


            </div>
            <Contact contactSection={contactSection} />
            <Footer />
        </>
    )
}

export default Home