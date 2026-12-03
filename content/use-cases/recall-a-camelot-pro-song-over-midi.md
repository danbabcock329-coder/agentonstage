---
title: "Recall a Camelot Pro song over MIDI"
slug: recall-a-camelot-pro-song-over-midi
category: "Show Control"
tools: ["Camelot Pro", "MIDI"]
difficulty: Intermediate
source_url: https://kb.audiomodeling.com/support/solutions/articles/206000041999-camelot-tutorial-10-remote-control
labels: ["Commercial product"]
summary: "Camelot Pro recalls one of 128 songs with MIDI CC32 and a scene with program change 1 to 128. Enable the function and set its channel first."
---

## What it does

Audio Modeling's Camelot Tutorial 10, "Remote Control," is the MIDI map for Camelot Pro. Remote control is under Settings, Remote Control, then MIDI, then From/By. A controller profile has to exist first, and it has to be pointed at a MIDI input that is already defined under Settings, MIDI, MIDI Inputs. Functions are assigned on that profile. The tutorial says you can use Learn, or you can type the message. Control Change and Note On are both assignment types. For a note, the tutorial says middle C is C3.

Two bank-select controllers are fixed once you enable them. The tutorial says CC0 selects one of 128 setlists, and CC32 selects one of 128 songs inside the current setlist. The song procedure is: open the Songs view and note the song's number in that setlist, edit the controller under Remote Control, MIDI, From/By, click Select Song with CC32, turn Enable remote on, set the MIDI channel with the Channel buttons, then send CC32 on that channel with the song number as the value. The figure caption says the song numbers in the Songs view are the values that recall those songs.

Select Scene with Program Change is the direct scene recall. Enable it on the same controller profile and set the channel, or leave the channel on ANY. The tutorial says the current song then responds to program change messages from 1 to 128 by loading the scene with the same number, in any order. When the message number is past the last scene in that song, Camelot ignores it and does not load the next song. The figure's example is a program change on channel 1 with value 4, which calls the scene named "jam out" in that example song, and any higher value does nothing in that song.

Next Scene is a separate assignment, not a fixed controller number. The tutorial's own example maps it to CC 86 with value 127, and it says that value is what makes the message a switch. Stepping Next Scene from the last scene of a song loads the first scene of the next song. Previous Scene from the first scene loads the previous song's last scene. Next Event stays inside the song. The tutorial says it also lands on markers, because markers are timeline events, and that stepping it on the last scene moves the transport to the end of the song and then does nothing. Go To Timeline Event is one command per event for the first 15 timeline events, each assigned to its own Control Change or Note On.

Level and mute are in the same remote-control list, per item, and the tutorial says they are assigned rather than sent as one shared address. An assistant that has not learned those assignments should stay on CC0, CC32, and program change.

[Switch Gig Performer songs over OSC](/use-cases/switch-gig-performer-songs-over-osc) is another song-recall map for a live host.

## How to set it up

1. In Camelot, define the MIDI input under Settings, MIDI, MIDI Inputs. Then open Settings, Remote Control, MIDI, From/By, add a controller profile, and set Controller MIDI Port to that input.
2. For songs, open the Songs view and read the number of the song in the active setlist. Edit the profile, select Select Song with CC32, turn Enable remote on, and set the channel. Send CC32 on that channel with the song number as the value.
3. For setlists, enable Select Setlist with CC00 the same way. The tutorial says CC0 selects one of 128 setlists and CC32 selects one of 128 songs in the setlist that is current.
4. For scenes, enable Select Scene with Program Change, set the channel or leave ANY, and send a program change from 1 to 128. The number loads the scene with that number in the current song. A number past the last scene is ignored.
5. If you assign Next Scene yourself, the tutorial says the last scene of a song plus another Next Scene loads the next song. Use Next Event when the step has to stay inside the song. Markers on the timeline count as events.

Source: [Camelot Tutorial 10: Remote Control](https://kb.audiomodeling.com/support/solutions/articles/206000041999-camelot-tutorial-10-remote-control).

## FAQ

### Which message number is the song?
CC32. The value is the song's number in the Songs view for the active setlist. CC0 is the setlist, and the tutorial says each of those controllers covers 128 entries. Enable remote has to be on, and the channel has to be the one you set on that function.

### Do program changes cross into the next song?
No. The tutorial says messages from 1 to 128 load the matching scene in the current song, and a number past the last scene is ignored. Next Scene is the command that does step into the next song, and only after you assign it.

### Is CC 86 always Next Scene?
No. CC 86 value 127 is the tutorial's example of an assignment, not a reserved controller. Next Scene, Next Event, and Go To Timeline Event run only after you map them on the controller profile.
