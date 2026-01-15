import React from "react";


function Landing () {
    return(
        <div>
            {/* <div id="loader-overlay">
                <div class="loader">
                    <img src="assets/images/animation.gif" width="500px" height="200px"/>

                </div>
            </div> */}

            <div class="wrapper lg:flex ">

            <nav class="fixed flex-col lg:flex-row bg-white border-gray-200 lg:h-screen lg:w-64 lg:border-r shadow-lg w-full">

                <div class="hidden lg:flex lg:flex-col lg:justify-between h-full">

                    <div class="p-6 border-b">
                        <a href="#home" class="text-xl font-bold text-gray-800">
                            Web Techneeq
                        </a>
                    </div>

                    <ul class="flex flex-col space-y-4 p-6">
                        <li><a class="hover:text-blue-600 text-gray-800" href="#home">Home</a></li>
                        <li><a class="hover:text-blue-600 text-gray-800" href="#benefits">Why use a vCard?</a></li>
                        <li><a class="hover:text-blue-600 text-gray-800" href="#register">Register With Us</a></li>
                        <li><a class="hover:text-blue-600 text-gray-800" href="#contact">Connect</a></li>
                    </ul>

                    <div class="p-6 border-t">
                        <ul class="flex space-x-4">
                            <li><a href="https://www.facebook.com/WebTechneeq/" target="_blank" class="text-gray-600 hover:text-blue-600"><i class="fa fa-facebook"></i></a></li>
                            <li><a href="https://www.instagram.com/webtechneeq/" target="_blank" class="text-gray-600 hover:text-pink-600"><i class="fa fa-instagram"></i></a></li>
                            <li><a href="https://twitter.com/webtechneeq" target="_blank" class="text-gray-600 hover:text-blue-400"><i class="fa fa-twitter"></i></a></li>
                        </ul>
                        <div class="text-sm text-gray-600 mt-2">
                            Powered by <a href="https://webtechneeq.com" class="text-blue-500 hover:underline">Web Techneeq</a>
                        </div>
                    </div>
                </div>

                <div class="lg:hidden bg-white border-b border-gray-200 shadow-md">
                    <div class="flex justify-between items-center p-4">

                        <a href="#home" class="text-lg font-bold text-gray-800">
                            Web Techneeq
                        </a>

                        <button id="menu-toggle" class="text-gray-800 focus:outline-none">
                            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7"></path>
                            </svg>
                        </button>
                    </div>

                    <div id="mobile-menu" class="hidden">
                        <ul class="flex flex-col space-y-4 p-4">
                            <li><a class="hover:text-blue-600 text-gray-800" href="#home">Home</a></li>
                            <li><a class="hover:text-blue-600 text-gray-800" href="#benefits">Why use a vCard?</a></li>
                            <li><a class="hover:text-blue-600 text-gray-800" href="#register">Register With Us</a></li>
                            <li><a class="hover:text-blue-600 text-gray-800" href="#contact">Connect</a></li>
                        </ul>
                        <ul class="flex justify-center space-x-4 p-4 border-t">
                            <li><a href="https://www.facebook.com/WebTechneeq/" target="_blank" class="text-gray-600 hover:text-blue-600"><i class="fa fa-facebook"></i></a></li>
                            <li><a href="https://www.instagram.com/webtechneeq/" target="_blank" class="text-gray-600 hover:text-pink-600"><i class="fa fa-instagram"></i></a></li>
                            <li><a href="https://twitter.com/webtechneeq" target="_blank" class="text-gray-600 hover:text-blue-400"><i class="fa fa-twitter"></i></a></li>
                        </ul>
                    </div>
                </div>
            </nav>

            <div className="md:ml-56 mx-20 ">

                <section class=" no-direction" id="home">
                    <div class="container">
                    <div class="row pd50 pdm0">
                        <div class="col-md-6 col-sm-6 text-left">
                            <div class="mt-10 txtpara">
                                <p class="text1">Stand out from the crowd with
                                </p>
                                <h3 class="text2">PAPERLESS</h3>
                                <h2 class="text3">BUSINESS CARDS</h2>
                                <p class="mt-20 txtpara">Web Techneeq's vCard is an effort to digitize the traditional visting cards exchanged during networking.</p>
                                <a href="#register" class="page-scroll btn btn-outline2 btn-md btn-square btn-animate mar-mb-mob"><span>GET STARTED <i class="fa fa-arrow-right" ></i><i class="ion-android-arrow-forward"></i></span></a>
                            </div>
                        </div>
                        <div class="col-md-6 col-sm-6 text-left">
                            <img src="assets/images/vcard/artwork.jpg"/>

                        </div>
                    </div>
                    </div>
                </section>

                <section class="grey-bg pt-40 pb-50" id="process">
                    <div class="container">
                    <div class="row our-process-style-02">
                        <div class="col-md-3 col-sm-6 col-xs-6 line xs-mb-30 sm-mb-30">
                            <div class="text-center">
                                <div class="icons">
                                    <i class="icon-tools default-color font-30px"></i> 
                                <img src="assets/images/vcard/1icon1.png"></img>
                                </div>
                            </div>
                            <div class="text-center">
                                <h4 class="font-500">STEP 1</h4> 
                                <p class="mb-0 fs-16 raleway-font pt-10">Easily create your <b>Digital</b> Business Card</p>
                            </div>
                        </div>
                        <div class="col-md-3 col-sm-6 col-xs-6 line xs-mb-30 sm-mb-30">
                            <div class="text-center">
                                <div class="icons">
                                    <i class="icon-tools default-color font-30px"></i> 
                                <img src="assets/images/vcard/2icon1.png"></img>
                                </div>
                            </div>
                            <div class="text-center">
                                <h4 class="font-500">STEP 1</h4> 
                                <p class="mb-0 fs-16 raleway-font pt-10"><b>Share</b> your cards with anyone with one click</p>
                            </div>
                        </div>
                        <div class="col-md-3 col-sm-6 col-xs-6 line xs-mb-30 sm-mb-30">
                            <div class="text-center">
                                <div class="icons">
                                    <i class="icon-globe default-color font-30px"></i> 
                                <img src="assets/images/vcard/3icon1.png"></img>
                                </div>
                            </div>
                            <div class="text-center">
                                <h4 class="font-500">STEP 2</h4> 
                                <p class="mb-0 fs-16 raleway-font pt-10">Create similar design cards for your <b>Entire Team</b></p>
                            </div>
                        </div>
                        <div class="col-md-3 col-sm-6 col-xs-6 line xs-mb-30">
                            <div class=" text-center">
                                <div class="icons">
                                    <i class="icon-mobile default-color font-30px"></i> 
                                <img src="assets/images/vcard/4icon1.png"></img>
                                </div>
                            </div>
                            <div class="text-center">
                                <h4 class="font-500">STEP 3</h4> 
                                <p class="mb-0 fs-16 raleway-font pt-10">Enable your clients to <b>Pay you Online</b> by scanning QR Codes</p>
                            </div>
                        </div>
                    </div>
                    </div>
                </section>

                <section class="white-bg pb-10 pt-0" id="benefits">
                    <div class="container">
                    <div class="row reverse">
                        <div class="col-md-5 col-sm-12">
                            <div class="responsive-screen">
                                <img src="assets/images/vcard/artwork2-cp.png" class="img-responsive section1-img" alt="laptop" />
                            </div>
                        </div>
                        <div class="col-md-7 col-sm-12 text-left pt-100 pb-10 pl-75 pr-75 mob-padding">
                            <div class="section-title mb-10">
                                <h2 class="raleway-font default-color mt-0">Becki is creative one page template</h2> 
                                <h1 class="raleway-font mt-0 font-50px font-300">Network smarter with Digital Business Cards</h1>
                                <h4 class="default-color raleway-font" ><b>restrict Contact!</b></h4> 
                            </div>
                            <p class="raleway-font">Stand out from the crowd with digital business cards. Not only are digital business cards better for the environment, they’re also better for your wallet and will help you make a great first impression.
                            </p>
                            </div>
                    </div>
                    </div>
                </section>


                <section class="white-bg pb-0 pt-0" >
                    <div class="container">
                        <div class="row benefits">

                            <div class="col-md-7 col-sm-12 text-left pt-100 pb-10 pl-75 pr-75 mob-padding">
                                <div class="section-title mb-10">
                                    <h1 class="raleway-font mt-0 font-50px font-300">Easily Share & Receive Information</h1>
                                </div>
                                
                                <p class="raleway-font">
                                    Gone are the days when you could share your business cards only when you met someone personally. Now, you can share your digital business card using a QR code, send it through email, a link, and more.
                                </p>
                                <p class="raleway-font">
                                    Anyone can receive your digital card, even if they are not registered with us.
                                </p>
                            </div>

                            <div class="col-md-5 col-sm-12">
                                <div class="responsive-screen">
                                    <img src="assets/images/vcard/artwork3.png" class="img-responsive section2-img" alt="Laptop with digital card" />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section class="white-bg pb-0 pt-0" id="about">
                    <div class="container">
                    <div class="row reverse">
                        <div class="col-md-5 col-sm-12">
                            <div class="responsive-screen">
                                <img src="assets/images/vcard/artwork4-cp.jpg" class="img-responsive" alt="laptop" />
                            </div>
                        </div>
                        <div class="col-md-7 col-sm-12 text-left pt-100 pb-10 pl-75 pr-75 mob-padding">
                            <div class="section-title mb-10">
                                <h2 class="raleway-font default-color mt-0">Becki is creative one page template</h2> 
                                <h1 class="raleway-font mt-0 font-50px font-300">Power-packed vC@rd with endless possibilities!</h1>
                                <h4 class="default-color raleway-font" ><b>restrict Contact!</b></h4> 
                            </div>
                            <p class="raleway-font">
                            Experience uninterrupted networking sessions without worrying about Business Cards getting over. We offer unlimited QR Code scans during the subscription period. Receivers will also be able to download .vcf files which will automatically store your contact in their phones.
                            </p>
                            <p class="raleway-font">
                            Keeping in mind the ongoing pandemic crisis, make your contacts aware with our special badge whether you have received the COVID-19 vaccination.
                            </p>
                            <p class="raleway-font">
                            Stylish & professional designs which are easy to edit through your personal dashboard. Worried about proof reading for spelling mistakes while printing cards? vC@rd allows you to correct information and keep it up-to-date without having to re-print.
                            </p>
                            </div>
                    </div>
                    </div>
                </section>


                <section class="white-bg pb-0 pt-0" >
                    <div class="container">
                    <div class="row benifits">

                        <div class="col-md-7 col-sm-12 text-left pt-100 pb-10 pl-75 pr-75 mob-padding">
                            <div class="section-title mb-10">

                                <h1 class="raleway-font mt-0 font-50px font-300">Digital business cards for the entire team</h1>

                            </div>
                            <p class="raleway-font">Set up your entire team with on-brand digital business cards. More affordable and eco-friendly than paper business cards, you receive exclusive benefits like corporate branding, administrative control, and more.
                            </p>
                            </div>
                        <div class="col-md-5 col-sm-12">
                            <div class="responsive-screen">
                                <img src="assets/images/vcard/artwork5-cp1.png" class="img-responsive section4-img mr-pr-0" alt="laptop" />
                            </div>
                        </div>
                    </div>
                    </div>
                </section>
                <section class="white-bg pb-50 pt-0 md-pb-0" >
                    <div class="container">
                    <div class="row reverse benifits">
                        <div class="col-md-5 col-sm-12">
                            <div class="responsive-screen">
                                <img src="assets/images/vcard/artwork6.png" class="img-responsive" alt="laptop" />
                            </div>
                            </div>
                            <div class="col-md-7 col-sm-12 text-left pt-100 pb-10 pr-75 pl-75 mob-padding">
                            <div class="section-title mb-10">

                                <h1 class="raleway-font mt-0 font-50px font-300">Virtual Backgrounds</h1>

                            </div>
                            <p class="raleway-font">A lot of people nowadays are turning towards Zoom or Microsoft Teams to conduct daily business. Be it workshops, seminars, events or client meets, everything is now virtual. Our Virtual Backgrounds carry your personalized vC@rd's QR Code and other select details. This enables viewers to scan and access your digital business card without even personally sharing the link. Select from a range of backgrounds and get started!
                            </p>
                            </div>

                    </div>
                    </div>
                </section>

                <section class="transition-none pb-30 pt-30 md-pt-20" id="register">
                    <div class="container">
                    <div class="row">
                        <div class="col-md-8 centerize-col text-center">
                            <div class="section-title2" id="hideDiv">
                                <h1 class="raleway-font">Register With Us</h1>
                                <h4 class="subtitle">Send us your details to get started. Our Representative will assist you further.</h4>
                            </div>
                            <div class="section-title2 success-msg" id="mail-status"></div>
                        </div>
                    </div>
                    </div>
                    <div class="container" id="toggle-icons">
                    <div class="row">
                        <div class="col-md-8 col-sm-11 col-xs-11 centerize-col text-center">
                            <div class="row">
                                <div class="col-md-6 col-sm-6 col-xs-6" id="indi-call">
                                <img class="reg-icon page-scroll" src="assets/images/register/individual.png" alt="Register as Individual"/>
                                </div>
                                <div class="col-md-6 col-sm-6 col-xs-6" id="team-call">
                                <img class="reg-icon" src="assets/images/register/team.png" alt="Register as Team"/>
                                </div>
                            </div>
                        </div>
                    </div>
                    </div>
                    <div class="container" id="indi-form" >
                    <div class="row mt-5 pd-lr">
                    <div class="col-md-2 col-sm-12 col-xs-12"></div>
                        <div class="col-md-8 col-sm-12 col-xs-12 individual-form">
                        
                            <form class="contact-form-style-01" action="#" id="frm" name="frmDetails" method="post">
                                <div class="messages"></div>
                                <div class="row">
                                <div class="col-md-12 col-sm-12">
                                    <div class="form-group">
                                        <label class="sr-only" for="name">Full Name *</label>
                                        <input type="text" name="name" class="md-input" id="name" placeholder="Full Name *" required data-error="Full Name is Required"/>
                                        <div class="help-block with-errors"></div>
                                    </div>
                                </div>
                                </div>
                                <div class="row">
                                <div class="col-md-6 col-sm-6 col-xs-12">
                                    <div class="form-group">
                                        <label class="sr-only" for="email">Email ID *</label>
                                        <input type="text" name="emailId" class="md-input" id="emailId" placeholder="Email ID *" required data-error="This is not a valid Email Address"/>
                                        <div id="emailId-info" class="info" ></div>
                                        <div class="help-block with-errors"></div>
                                    </div>
                                </div>
                                <div class="col-md-6 col-sm-6 col-xs-12">
                                    <div class="form-group">
                                        <label class="sr-only" for="email">Contact Number *</label>
                                        <input type="text" name="mobileNo" placeholder="Mobile Number *" class="md-input" id="mobileNo" required data-error="Mobile Number doesn't seem valid"/>
                                        <div id="mobileNo-info" class="info" ></div>
                                        <div class="help-block with-errors"></div>
                                    </div>
                                </div>
                                </div>
                                <div class="row">
                                <div class="col-md-6 col-sm-6 col-xs-12">
                                    <div class="form-group">
                                        <label class="sr-only" for="email">Business Name *</label>
                                        <input type="text" name="businessName" class="md-input" id="businessName" placeholder="Business Name *" required data-error="Registered Business Name is Mandatory"/>
                                        <div class="help-block with-errors"></div>
                                    </div>
                                </div>
                                <div class="col-md-6 col-sm-6 col-xs-12">
                                    <div class="form-group">
                                        <label class="sr-only" for="email">GST or PAN No. *</label>
                                        <input type="text" name="reg-no" class="md-input" id="reg-no" placeholder="GST or PAN Number *" required data-error="Enter Valid Registration Number"/>
                                        <div class="help-block with-errors"></div>
                                    </div>
                                </div>
                                </div>
                                <div class="row">
                                <div class="col-md-12 col-sm-12">
                                    <div class="text-center">
                                        <button type="submit" name="submit" id="submit" class="btn btn-outline btn-md btn-square btn-animate remove-margin"><span>Register Me <i class="ion-android-arrow-forward"></i></span></button>
                                    </div>
                                </div>
                                </div>
                            </form>
                        </div>
                        <div class="col-md-2 col-sm-12 col-xs-12"></div>
                    </div>
                    </div>

                    <div class="container" id="team-form" >
                    <div class="row mt-5 pd-lr">
                    <div class="col-md-2 col-sm-12 col-xs-12"></div>
                        <div class="col-md-8 col-sm-12 col-xs-12 team-form">
                        
                            <form class="contact-form-style-01" action="#" id="teamfrm" name="teamfrmDetails" method="post">
                                <div class="messages"></div>
                                <div class="row">
                                <div class="col-md-7 col-sm-7 col-xs-12">
                                        <div class="form-group">
                                        <label class="sr-only" for="tbusiness">Company Name *</label>
                                        <input type="text" name="tbusinessName" class="md-input" id="tbusinessName" placeholder="Company Name *" required data-error="Company Name is Mandatory"/>
                                        <div class="help-block with-errors"></div>
                                        </div>
                                </div>
                                    <div class="col-md-5 col-sm-5 col-xs-12">
                                    <div class="form-group">
                                        <label class="sr-only" for="treg-no">GST or PAN No. *</label>
                                        <input type="text" name="treg-no" class="md-input" id="treg-no" placeholder="GST or PAN Number *" required data-error="Enter Valid Registration Number"/>
                                        <div class="help-block with-errors"></div>
                                    </div>
                                </div>
                                </div>
                                    <div class="row">
                                    <div class="col-md-4 col-sm-4 col-xs-12">
                                    <div class="form-group">
                                        <label class="sr-only" for="tsize">Team Size *</label>
                                        <input type="number" name="tsize" class="md-input" id="tsize" placeholder="Team Size *" required data-error="Helps Us Evaluate the No. of vCards Required"/>
                                        <div class="help-block with-errors"></div>
                                    </div>
                                </div>
                                <div class="col-md-8 col-sm-8 col-xs-12">
                                    <div class="form-group">
                                        <label class="sr-only" for="tname">Representative Name *</label>
                                        <input type="text" name="tname" class="md-input" id="tname" placeholder="Representative Name *" required data-error="Full Name is Required"/>
                                        <div class="help-block with-errors"></div>
                                    </div>
                                </div>
                                </div> 
                                <div class="row">
                                <div class="col-md-6 col-sm-6 col-xs-12">
                                    <div class="form-group">
                                        <label class="sr-only" for="temail">Representative Email ID *</label>
                                        <input type="text" name="temailId" class="md-input" id="temailId" placeholder="Representative Email ID *" required data-error="This is not a valid Email Address"/>
                                        <div id="temailId-info" class="info" ></div>
                                        <div class="help-block with-errors"></div>
                                    </div>
                                </div>
                                <div class="col-md-6 col-sm-6 col-xs-12">
                                    <div class="form-group">
                                        <label class="sr-only" for="tmobileNo">Representative Contact Number *</label>
                                        <input type="text" name="tmobileNo" placeholder="Representative Mobile Number *" class="md-input" id="tmobileNo" required data-error="Mobile Number doesn't seem valid"/>
                                        <div id="tmobileNo-info" class="info" ></div>
                                        <div class="help-block with-errors"></div>
                                    </div>
                                </div>
                                </div>
                                <div class="row">
                                <div class="col-md-12 col-sm-12">
                                    <div class="text-center">
                                        <button type="submit" name="register" id="register" class="btn btn-outline btn-md btn-square btn-animate remove-margin"><span>Register Us <i class="ion-android-arrow-forward"></i></span></button>
                                    </div>
                                </div>
                                </div>
                                
                            </form>
                        </div>
                        <div class="col-md-2 col-sm-12 col-xs-12"></div>
                    </div>
                    </div>

                </section>

                <section class="grey-bg transition-none pb-30 pt-30" id="contact">
                    <div class="container">
                    <div class="row">
                        <div class="col-md-8 centerize-col text-center">
                            <div class="section-title2">
                                <h2 class="raleway-font default-color">Just Keep In Touch</h2> 
                                <h1 class="raleway-font">Get Connected</h1>
                                <h4 class="subtitle">Join us for a cup of coffee, and let's think about ideas to grow your business.</h4>
                            </div>
                        </div>
                    </div>
                    </div>
                    <div class="container">
                    <div class="row mt-15">
                        <div class="col-md-12 col-sm-12 col-xs-12">
                            <div class="row">
                                <div class="col-md-4 col-sm-12 col-xs-12">
                                <div class="section-title text-center">
                                    <h2 class="raleway-font default-color upcase">Corporate Office</h2>
                                    <p class="mt-10">M/s. Web Techneeq, <br/>2nd Flr, 74/II Technopark, Opp. Seepz Gate No. 2, "C" Cross Road, MIDC, Andheri East, Mumbai - 400093, Maharashtra, India
                                    </p>
                                </div>
                                </div>
                                <div class="col-md-4 col-sm-12 col-xs-12">
                                <div class="section-title text-center">
                                    <h2 class="raleway-font default-color upcase">Office Number</h2>
                                    <p class="mb-10 mt-10">(+91) 8291931139</p>
                                </div>
                                </div>
                                <div class="col-md-4 col-sm-12 col-xs-12">
                                <div class="section-title text-center">
                                    <h2 class="raleway-font default-color upcase">Email Address</h2>
                                    <p class="mb-0 mt-10"><a href="mailto:vcard@webtechneeq.com">vcard@webtechneeq.com</a></p>
                                </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    </div>
                </section>

                <footer class="footer">
                    <div class="footer-copyright">
                    <div class="container">
                        <div class="row">
                            <div class="col-md-12 col-xs-12 text-center">
                                <ul class="socialicon text-left">
                                <li><a href="https://www.facebook.com/WebTechneeq/" target="_blank"><i class="fa fa-facebook"></i></a></li>
                                <li><a href="https://www.instagram.com/webtechneeq/" target="_blank"><i class="fa fa-instagram"></i></a></li>
                                <li><a href="https://twitter.com/webtechneeq" target="_blank"><i class="fa fa-twitter"></i></a></li>
                                </ul>
                                <div class="copy-right">Powered by<a href="https://webtechneeq.com" target="_blank"> Web Techneeq</a></div>
                                <div class="copy-right"><a href="privacypolicy.php" > Privacy Policy</a> |<a href="Disclaimer.php"> Disclaimer </a></div>
                            </div>
                        </div>
                    </div>
                    </div>
                </footer>

                <a href="javascript:" id="return-to-top">
                    <i class="icofont icofont-arrow-up"></i> 
                    <i class="fa fa-arrow-up"></i>
                </a>
                <a href="https://api.whatsapp.com/send?phone=918291931139&amp;text=Hi! I am interested in creating my vCard.&amp;source=website" id="whatsapp"><i class="fa fa-whatsapp"></i></a>

            </div>
            </div>
        </div>
    )
}

export default Landing;