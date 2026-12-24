// Directions for the demos of the 30 sessions: [what you find out, [[do this, you see this], ...]]
const DG={
m1s1:['You find out how one neuron makes a decision.',[
['Read the picture: three inputs, three weights, one sum.','With the canteen numbers the sum is 2, so the answer is GO.'],
['Click "Raining". Then move "Weight: Raining" to −5.','The sum falls below zero: stay and study.'],
['Press "All zero" and click the inputs.','Nothing changes. A weight of zero makes an input unimportant.'],
['Press "Canteen" and move only "Bias" from left to right.','The bias decides how easily the neuron fires. Find the point where the answer flips.']]],
m1s2:['You find out what one line can do, and when it is not enough.',[
['Press "Train" and watch the line.','After some rounds no point has a dark ring.'],
['Choose "Mango" and click once in the middle of the lemons. Train again.','The line never comes to rest. One line cannot solve this.'],
['Press "XOR" and train with "One perceptron".','The line wanders and always makes mistakes.'],
['Press "MLP, 8 + 8 hidden" and train on XOR again.','The border bends, and soon all points are right.']]],
m1s3:['You find out what the bend in a neuron is for.',[
['Choose "Sigmoid" and move "Input z" to 5.','The output is almost 1, and the slope is almost 0. Here it learns nearly nothing.'],
['Choose "ReLU" and do the same.','The slope is 1. It still learns.'],
['Go down to "Softmax election" and raise "Score of Upma" until upma is ahead.','The other shares become smaller. Together they are always 100%.'],
['Press "Add 5 to all".','The shares do not change. Only the distances between the scores count.']]],
m1s4:['You find out how a network measures its mistakes.',[
['Drag the two yellow handles. Make the red squares small.','The MSE falls. Can you get below 0.2?'],
['Press "Auto fit".','Gradient descent finds the best line alone.'],
['Press "Add an outlier" and "Auto fit" again.','One bad point pulls the whole line, because its square is so large.'],
['Go down to "Confidence meter" and move the slider to 1%.','The loss jumps to 4.61. Sure and wrong is the most expensive place.']]],
m1s5:['You find out how a network walks downhill.',[
['Vote for a winner, then press "Race".','Four optimizers walk to the star, each in its own style.'],
['Move "Learning rate" to 1.1, press "Back to start" and race again.','Plain SGD jumps over the valley and flies away.'],
['Press "Bumpy" and click different starting points on the map.','Some walkers stop in a small hole and never find the lowest point.'],
['Go down to the example with one neuron. Compute the next line on paper, then press "Next step".','Forward, loss, slopes, update: the four steps of every training.']]],
m1s6:['You find out why a network can be too clever, and what helps.',[
['Move "Knobs in the model" to 11.','The curve goes through every training point. The training error is almost 0.'],
['Press "New exam".','The exam error is much larger. The model has learned by heart.'],
['Look for the number of knobs with the smallest exam error.','It is a small number, not the largest one.'],
['Go down to "Dropout" and press "Next mini-batch" five times.','Each time other neurons sleep. Press "Test time": all are awake.']]],
m2s1:['You find out how a filter sees an edge.',[
['Press "One step" and compute the number yourself before you read it.','Nine products and one sum. The red square shows the place.'],
['Press "Horizontal edge", then "Vertical edge".','Another filter answers at another place of the same picture.'],
['Press "Clear image" and draw your own shape with the mouse. Press "Play".','The window slides over the whole picture. The speed buttons at the top work here.'],
['Go down to "What a trained CNN sees" and draw a digit.','Eight maps in the first layer. Nobody has programmed these filters, they were learned.']]],
m2s2:['You find out how the size of a picture changes in a CNN.',[
['Read the shapes of the "Digit reader" from left to right.','The picture becomes smaller, and the number of maps grows.'],
['Remove both lines "Max pool".','The dense layer becomes huge. Most weights are always there.'],
['Press "Empty, 32×32×3" and build your own network. Guess each shape before you add the layer.','A mistake is shown at once, for example a conv layer after flatten.'],
['Challenge: three conv layers, ten outputs, fewer than 10,000 weights.','Tip: use "Add global average pool".']]],
m2s3:['You find out where three famous networks have their weights.',[
['Press "LeNet-5", "AlexNet" and "VGG-16" and look at "Weights per layer".','The longest bar is always near the end: a dense layer in AlexNet and VGG.'],
['Press "Numbers in each output".','Now the first layers are the largest. They need the memory.'],
['Compare the three bars at the bottom.','60 thousand, 61 million, 138 million weights.'],
['Talk with your neighbour: which one goes onto a cheap phone?','None of the two large ones. MobileNet in Module 4 is the answer.']]],
m2s4:['You find out what batch norm does with the numbers.',[
['Move "Shift of the input" to 6 and to −6.','The upper cloud moves, the lower one stays at zero.'],
['Move "gamma (stretch)" and "beta (shift)".','Now the lower cloud changes. The network may choose this itself.'],
['Set "Batch size" to 2 and press "Next mini-batch" several times.','The mean jumps. Two examples are not enough to know it.'],
['Go down to "Two networks, one with batch norm" and press "Train both" three times.','With batch norm the training is usually calmer at a high learning rate. Not in every run.']]],
m2s5:['You follow a digit from the pen to the answer.',[
['Press "Clear" and draw a digit.','Three pictures show the preparation: find it, make it 28 × 28, turn it into numbers.'],
['Draw it very small in one corner.','It still works, because the digit is cut out and centred first.'],
['Draw a letter or a face.','The network must answer with a digit. It has no way to say "I do not know".'],
['Collect 20 digits from the class: draw, then click the digit that you meant.','The table shows which digits are mixed up, for example 4 and 9.']]],
m2s6:['You find out how one photo becomes a hundred.',[
['Move "Rotate", "Zoom" and "Brightness" a little.','Still a cat. For the network every number is new.'],
['Look at "Twelve random versions" and press "Another twelve".','Would you keep all of them for the training?'],
['Press "Digit 6" and rotate it to 180°.','Now it is a 9, but the label still says 6. This change is not allowed.'],
['Set the sliders as you like and let the class vote "Safe" or "Unsafe".','The rule: you must still be able to say the label.']]],
m3s1:['You find out how far you get only by counting words.',[
['Press "Write a text" a few times.','It sounds a little like the text above, but it makes no sense.'],
['Press "2 words", then "3 words", and write again.','It sounds better, but it only copies. Read the line below the text.'],
['Press "Shuffle the words".','The same words in another order: everything is lost. Order is information.'],
['Paste your own text, for example your last ten messages.','The machine writes like you. Almost.']]],
m3s2:['You find out why a simple RNN forgets.',[
['Leave the slider at 0.90 and count the bars.','After 44 steps only 1% is left.'],
['Read the sentence at the bottom.','The last words are dark, the first ones are almost gone. So "Mysuru" does not help any more.'],
['Move the slider to 1.10.','The opposite: the number explodes.'],
['Type your own long sentence.','The words at the beginning disappear first.']]],
m3s3:['You are the three gates of an LSTM.',[
['Set the output gate to 0 and press "Read this word" until "in".','Only read. Nothing must be stored yet.'],
['Before you read "Mysuru", move the input gate to 1. Then move it back to 0.','"Mysuru" lies on the memory belt with 100%.'],
['Keep the forget gate at 1 and read on until the last word.','The belt does not lose anything.'],
['Open the output gate and read the last word.','"Rahul lives in Mysuru". You are a good gatekeeper.'],
['Press "Start again" and set the forget gate to 0.8 this time.','20% is lost at every word. At the end the city is gone.']]],
m3s4:['You find out how a GRU mixes the old and the new.',[
['Move the update gate z to 0, then to 1.','0 keeps the old memory. 1 takes only the new idea.'],
['Set z to 0.25 and press "Use as old memory, next step" several times.','The memory moves slowly to the new idea.'],
['Move the reset gate r to 0.','The new idea now looks only at the input and forgets the past.'],
['Go down to "How many weights?" and choose your own sizes.','The GRU always has about three quarters of the weights of an LSTM.']]],
m3s5:['You find out why it helps to read from both sides.',[
['Read only the left side and guess the hidden word.','Not easy: many words are possible.'],
['Now the right side appears. Guess again.','Suddenly it is clear.'],
['Do all six sentences.','The line at the bottom compares both rounds.'],
['Think of a task where the right side does not exist yet.','For example live translation or tomorrow\'s share price.']]],
m3s6:['You read a review with the eyes of a GRU.',[
['Read the curve from left to right.','After "boring" the opinion falls, after "brilliant" it rises again.'],
['Press the four examples.','"not bad at all" and the sarcasm are difficult for a small network.'],
['Write your own review and try to fool it.','Grey words are unknown to the network.'],
['Go down to the letter writer and press "Write". Then set the temperature to 0.2 and to 1.4.','Low: careful and boring. High: creative and full of mistakes.']]],
m4s1:['You find out how many weights you can teach with a few photos.',[
['Leave 500 photos and 5 classes.','Only the new head learns: about 13 weights per photo. Comfortable.'],
['Move "unfreeze" step by step to the right.','Thousands of weights per photo. The network can learn your photos by heart.'],
['Choose VGG16 as base network.','The head is smaller, because VGG16 gives only 512 numbers.'],
['Find a setting that is safe for your own project.','More photos allow more open layers.']]],
m4s2:['You use a network that has seen 1.2 million photos.',[
['Press "toucan". The first time it loads the network.','Four guesses with percent.'],
['Press "Use the camera" or choose your own photo.','Everything stays on your device.'],
['Look for an object that fools it.','Things that are not in its 1,000 classes must get a wrong name.'],
['Go down to "The cheap convolution" and move the three sliders.','The version of MobileNet is about eight times cheaper with 3 × 3 filters.']]],
m4s3:['You find out how a network cleans a picture.',[
['Move "noise" from left to right.','On the left what the network gets, on the right what it gives back.'],
['Look at the 32 bars.','This is all that the decoder knows about your digit.'],
['Press "Clear" and draw your own digit.','It works best for digits in the usual place and size.'],
['Draw a smiley.','It becomes something like a digit. The network has never seen anything else.']]],
m4s4:['You walk through a map on which every point is a digit.',[
['Move the mouse or your finger over the map.','The large picture changes without a jump.'],
['Find the border between 4 and 9.','In the middle there is a digit that nobody has written.'],
['Press "Take a walk".','Two numbers move, and one digit becomes the next.'],
['Press "Random z" five times.','New digits from random numbers. This is what "generative" means.']]],
m4s5:['You are the discriminator.',[
['Click on every digit that you think is false. Then press "Check".','Green frame: you were right.'],
['Press "New digits" and play five rounds.','Can you beat the coin with its 50%?'],
['Ask yourself what gives the false ones away.','Small dots far from the digit, broken lines. The discriminator uses such signs too.'],
['Train your own GAN in the playground.','You see both players at work.']]],
m4s6:['You find out why "fair" has more than one meaning.',[
['Move "limit" and read the table.','The same limit is not the same for both groups.'],
['Press "Two limits" and make the row "Got a loan" equal.','Now another row is different.'],
['Try to make all three rows equal.','Usually this is not possible. Somebody must choose.'],
['Discuss: which row is the most important one, and who should decide?','This is not a question for the computer.']]],
m5s1:['You build a Keras model without typing.',[
['Read the shapes behind the layers.','(26, 26, 16) means 16 maps of 26 × 26.'],
['Remove "Flatten()" .','The output is still a picture. Read the message.'],
['Press "Start again" and build a network with fewer than 10,000 weights.','Tip: "+ GlobalAveragePooling2D()".'],
['Copy the code at the bottom into Colab.','model.summary() must show the same number of weights.']]],
m5s2:['You find out why the order of five lines is important.',[
['Press "Run" without any change.','An error, or a model that does not learn.'],
['Move the lines with the arrows: pred, loss, zero_grad, backward, step. Then run.','The loss falls to zero: the model has learned y = 3x.'],
['Move zero_grad directly before step and run.','No error, but it learns nothing. This is the dangerous kind of mistake.'],
['Press "What if I forget zero_grad()?"','The weight swings for ever.']]],
m5s3:['You find out how small a network can become.',[
['Press "8 bits" and compare the two answers.','Almost no difference, and the file is four times smaller.'],
['Press "4 bits", "3 bits" and "2 bits".','At some point the answers become wrong.'],
['Draw your own digit and go through all sizes again.','A clear digit survives longer than a strange one.'],
['Write down the smallest size that you would put into an app.','Test it with twenty digits, not with one.']]],
m5s4:['You draw the line between healthy and sick.',[
['Move "threshold" to the left, then to the right.','Left: many false alarms. Right: sick people are missed.'],
['Set the threshold to 0.65 and "how common is the illness" to 1%.','Most alarms are now false, although the network is the same.'],
['Agree in the class on one threshold.','Which mistake is worse? There is no correct answer without this question.']]],
m5s5:['You calculate with words.',[
['Press "cricket", "fever" and "bangalore".','The neighbours have a similar meaning, because they stand in similar sentences.'],
['Type a word of your own and press "Find".','Only English words in small letters are known.'],
['Press the first three calculations one after the other.','paris − france + italy gives rome: directions have a meaning.'],
['Press "doctor − man + woman".','An old prejudice from the texts. The network has learned that too.']]],
m5s6:['You make a plan for your project.',[
['Choose the data that you have.','The plan changes: model, baseline and measure.'],
['Set the weeks and the number of examples.','Few examples: transfer learning. Many: more freedom.'],
['Copy the plan into your notebook and write a name behind every line.','A line without a name will not be done.'],
['Open the list of 40 projects and register your team.','The faster team gets the project.']]]};
// four quiz questions that need the picture from the slide get their context here
{const fix=(id,a,b)=>{const q=L.find(l=>l.id===id).q.find(q=>q[0].startsWith(a));if(q)q[0]=b};
fix('m3s2','In the example, what happens','The memory of an RNN is h = tanh(Wx × input + Wh × old h + b). What happens if Wh = 0?');
fix('m3s5','Input: 12 words','A tagger gives each word one of 4 tags (as 4 probabilities). Input: one sentence with 12 words. The output has the shape');
fix('m5s1','Why does Dense(10) have 27,050','Conv2D(16, 3), MaxPooling2D, Flatten, Dense(10) on a 28 × 28 picture: why does Dense(10) have 27,050 weights?');
fix('m5s4','90 healthy, 10 sick','90 healthy, 10 sick. Class weight = all examples ÷ (number of classes × examples of this class). Weight of the class "sick"?')}
