I am a computer engineering undergraduate student currently in my 4th year doing an internship at wso2. I want to create a portfolio site for me.
I do not have a clear plan on how to structure the site. 
I have done 4 main projects - FoodBuddy, RehabGait, Symbolic Music Generation using xLSTM, Internship Project. In addition to listing them in the landing page, I want the viewers to be able to click on the card and then see more details, images, videos about the project. These things should not be hardcoded, that means, I should be able to add a new project without changing the code, by filling a form. The project description should support markdown.
I should be able to document my journey in their (for example- important things happened during my internship, places I visit during that time - daily/weekly updates - they may have an image/video, date, description and so on. I want to be able to add images. (so I guess we need some database and image storage facilities as well right? I want them to be free as well - does firebase works?)
In projects, when describing I want to be able to render markdown as well.

I want the daily updates to be in a different tab or something, so the important main details are not cluttered.
I also love music and dogs - I play instruments and I take photos of dogs, I want a place to add them too. (I can upload the videos to youtube and put a link, so the site can render it on the page)

The updates should be through forms, not by manually editing the codebase and rebuilding. So, for those things, we need authentication as well right? O.W. it is not secure. I should be the only one who should have authorization to do those modifications. (all the details should be modifiable, even the images, the replaced images should be automatically deleted from the storage)
Anyone should be able to see the stuff in the site, it's just that otheres cannot update stuff.

The frontend should use nextjs and always follow modualrity and best practices. Do not include everything in a single file, organize files in a readable manner like a senior softeware engineer do.  Styling should be with tailwind css with best practices. The UI should be modern minal and support both light and dark modes correctly. Iterate until the UI looks good and correct, look for contrast mismatches and inconsistencies. Do not use random colors and styles here and there, make it centralized and easily changeable - use a consistent theme.
Project initiation/initial file creation should not be done manually (creating file by file), refer the official documentation and ask me to run the connamd line commands so that everything is ready to go.

First create a well structured plan, that divide this project into multiple manageable stages. First, let's do an MVP. THen iteratively add features.

I also want to use git for version controlling and github pages to deploy the site. (I have seen that github.io domain thing that people use for their portfolio)
ALso need to setup github action to automatically deploy the site (or does github pages automatically do it? I think not for next js right)

When generating the code, make sure to use git to commit the related changes with a good commit message.

I have not yet setup a github repo for this, I want you to guide me from the begininig.

Also take care of CLAUDE.md file, fill it with the relevant details.
