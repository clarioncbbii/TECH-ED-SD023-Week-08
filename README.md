# REFLECTION

Please also provide an assignment reflection in your project README.md file.

## REQUIRED

#### What requirements did you achieve?

- Display all posts on the page, with an option to sort them in ascending or descending order.
- Create a SQL schema for a posts table and a comments table, with the comments being connected to the posts table with a foreign key.
- Create a delete button on posts that allows users to delete the post from the database.
- Create a form which saves comments to a dedicated comments table, with the comments being connected to the posts table with a foreign key.
- Allow users to comment on individual posts in their dynamic routes. Comments should be associated with posts, and have a dynamic route (e.g. /posts/:postid).
- Add a redirect when a user creates a post to redirect them to the posts page.

#### Were there any requirements or goals that you were unable to achieve?

Some of the above features which were implemented do not work entirely. Let me explain:

- the delete button has been created but it is not fully functional; I actually got it half working once and got tangled up and never found my way back. In hindsight I wish I had done that work on a branch, however it was serendipity that led me there so no premeditation in that regard
- the form saves the comments however it does not auto-populate foreign key so i think I have missed some minor syntax (see DB-table-screenshot in Planning Docs for context); when the anime id is hardcoded the comment does indeed show up so I know it is 95% there
- I implemented the revalidate rather than redirect as per Manny's briefing instructions which I do believe works but because of the aforementioned issue with the foreign key I cannot fully confirm

#### If so, what was it that you found difficult about these tasks?

Next.js is very unintuitive to me; from when we started it I have found great difficulty in keeping track of all the moving parts. Though I think I did quite well to structure my app, I did not write out a component tree so at times found myself lost as to where certain variables came from and where their 'dependents' were.
Bug fixing was A LOT easier though because Next's error logs are so explicit.

## OPTIONAL

#### Feel free to add any other reflections you would like to share about your submission, for example:

I did not fully complete my app this week. My weekend was inundated with personal matters that needed to be attended to and thus the assignment went onto the back burner.
It is my first time missing a deadline so I did feel a bit dissapointed but I did some good graft on Thu/Fri so what I managed to produce is quite impressive to me.

#### Requesting feedback about a specific part of your submission.

As usual, organisation, logic, planning and approach feedback is much appreciated.

#### What useful external sources helped you complete the assignment (e.g Youtube tutorials)?

Manny and Bertie! Super helpful being able to bounce ideas off them and ensure I was on the right track. No external sources besides the Next documentation

#### What errors or bugs did you encounter while completing your assignment? How did you solve them?

I believe I mentioned some of them above already so I won't be redundant.

#### What went really well and what could have gone better?

I managed to retain my usual schedule of doing majority of the logic on Thu/Fri while support is available. It greatly reduced my stress levels knowing I would not be able to finish it off completely. My planning was also much quicker this week and I feel like though some parts are not entirely fleshed out, I have consolidated quite a bit of learning.
However, there are stil some learning opportunities re: props, client vs. server components and Next is general.

<!-- ============== REFERENCES ============== -->

Anime Compilation ("/all-animes" page) - https://wallpapers.com/images/hd/male-anime-characters-epic-poster-collection-f9bu79hsvsiblrt3.jpg
Backup image- https://froheyo.com/cdn/shop/products/Animepostercollagefroheyo_3.jpg?v=1659604793
