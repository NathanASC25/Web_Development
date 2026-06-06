let gPowerlvl = 0;
let gSpeedlvl = 0;
let gStructurelvl = 0;
let gScannerStatus = false;
let gDefensiveSystems = false;
let gHydroUsed = false;
let gNuclearUsed = false;
let gSolarUsed = false;
let gRobotSelected = false;
const chassisStart = `Chassis: None`;

let initialize = () =>
{
	let characterName = document.getElementById("name");
	characterName.innerHTML = chassisStart;
}

let powerChange = (num) =>
{
	let powerUsed = gHydroUsed || gNuclearUsed || gSolarUsed;
	if (powerUsed)
	{
	    gPowerlvl += num;
	    if (gPowerlvl < 0)
	    {
	        gPowerlvl = 0;
	    }
	    if (gSolarUsed && gPowerlvl >= 10)
	    {
	        gPowerlvl = 10;
	    }
	    if (gHydroUsed && gPowerlvl >= 8)
	    {
	        gPowerlvl = 8;
	    }
	    if (gNuclearUsed && gPowerlvl >= 12)
	    {
		    gPowerlvl = 12;
	    }
	}
	powerDisplay();
}
let speedChange = (num) =>
{
	let powerUsed = gHydroUsed || gNuclearUsed || gSolarUsed;
	if (powerUsed)
	{
	    gSpeedlvl += num;
	    if (gSpeedlvl < 0)
	    {
	        gSpeedlvl = 0;
	    }
	    if (gSolarUsed && gSpeedlvl >= 10)
	    {
	        gSpeedlvl = 10;
	    }
	    if (gHydroUsed && gSpeedlvl >= 12)
	    {
	        gSpeedlvl = 12;
	    }
	    if (gNuclearUsed && gSpeedlvl >= 14)
	    {
	        gSpeedlvl = 14;
	    }
	}
	speedDisplay();
}
let structureChange = (num) =>
{
    let powerUsed = gHydroUsed || gNuclearUsed || gSolarUsed;
    if (powerUsed)
	{
	    gStructurelvl += num;
	    if (gStructurelvl < 0)
		{
		    gStructurelvl = 0;
	    }
	    if (gSolarUsed && gStructurelvl >= 10)
	    {
	        gStructurelvl = 10;
	    }
	    if (gHydroUsed && gStructurelvl >= 10)
	    {
	        gStructurelvl = 10;
	    }
	    if (gNuclearUsed && gStructurelvl >= 4)
	    {
	        gStructurelvl = 4;
	    }
	}
	structureDisplay();
}
let scannerChange = () =>
{
	let powerUsed = gHydroUsed || gNuclearUsed || gSolarUsed;
    if (powerUsed)
	{
	    if (!gScannerStatus)
	    {
		    gScannerStatus = true;
	    }
	    else
	    {
	        gScannerStatus = false;
	    }
	}
	scannerDisplay();
}
let powerDisplay = () =>
{
	let power = document.getElementById("powerOutput");
	let powerUsed = gHydroUsed || gNuclearUsed || gSolarUsed;
	if (!powerUsed)
	{
	    power.innerHTML = "No Power Type Selected.";
	}
	else if (gPowerlvl > 0)
	{
	    power.innerHTML = "Power Level: " + gPowerlvl;
		power.style.color = "#33b827";
	}
	else
	{
		power.innerHTML = "Power Level: " + gPowerlvl;
		power.style.color = "#85091d";
	}
}
let speedDisplay = () =>
{
	let speed = document.getElementById("speedOutput");
	let powerUsed = gHydroUsed || gNuclearUsed || gSolarUsed;
	if (!powerUsed)
	{
		speed.innerHTML = "No Power Type Selected.";
	}
	else if (gSpeedlvl > 0)
	{
		speed.innerHTML = "Top Speed: " + gSpeedlvl;
		speed.style.color = "#33b827";
	}
	else
	{
		speed.innerHTML = "Top Speed: " + gSpeedlvl;
		speed.style.color = "#85091d";
	}
}
let structureDisplay = () =>
{
	let structure = document.getElementById("integrityOutput");
	let powerUsed = gHydroUsed || gNuclearUsed || gSolarUsed;
	if (!powerUsed)
	{
		structure.innerHTML = "No Power Type Selected.";
	}
	else if (gStructurelvl > 0)
	{
	    structure.innerHTML = "Structural Integrity: " + gStructurelvl;
		structure.style.color = "#33b827";
	}
	else
	{
		structure.innerHTML = "Structural Integrity: " + gStructurelvl;
		structure.style.color = "#85091d";
	}
}
let scannerDisplay = () =>
{
    let scanner = document.getElementById("scannerStatus");
	let scanner2 = document.getElementById("scannerStatus2");
	let powerUsed = gHydroUsed || gNuclearUsed || gSolarUsed;
    if (!powerUsed)
    {
		scanner.innerHTML = "No Power Type Selected.";
	}
    else
    {
	    if (gScannerStatus)
		{
		    scanner.innerHTML = "Scanners: On";
			scanner.style.color = "#33b827";
			scanner2.innerHTML = "Turn Off";
		}
		else
		{
		    scanner.innerHTML = "Scanners: Off";
			scanner.style.color = "#85091d";
			scanner2.innerHTML = "Turn On";
		}
	}				
}
let defenseDisplay = () =>
{
	let defense = document.getElementById("defenseSystems");
	let defense2 = document.getElementById("defenseSystems2");
	let powerUsed = gHydroUsed || gNuclearUsed || gSolarUsed;
	if (!powerUsed)
	{
		defense.innerHTML = "No Power Type Selected.";
	}
	else
	{
		if (gDefensiveSystems)
		{
		    defense.innerHTML = "Defensive Systems: On";
			defense.style.color = "#33b827";
			defense2.innerHTML = "Turn Off";
		}
		else
		{
		    defense.innerHTML = "Defensive Systems: Off";
			defense.style.color = "#85091d";
			defense2.innerHTML = "Turn On";
	    }
	}
}
let changeDefensive = () =>
{
	let powerUsed = gHydroUsed || gNuclearUsed || gSolarUsed;
	if (powerUsed)
	{
		if (!gDefensiveSystems)
		{
			gDefensiveSystems = true;
		}
		else
		{
			gDefensiveSystems = false;
		}
	}
	defenseDisplay();
}
let supplySelect = (str) =>
{
	if (str === "hydro")
	{
		gHydroUsed = true;
	    gNuclearUsed = false;
		gSolarUsed = false;
		powerUsed = gHydroUsed;
	    supplyDisplay();
		if (gPowerlvl > 8)
		{
			gPowerlvl = 8;
			powerDisplay();
		}
		if (gSpeedlvl > 12)
		{
			gSpeedlvl = 12;
			speedDisplay();
		}
		if (gStructurelvl > 10)
		{
			gStructurelvl = 10;
			structureDisplay();
		}
	}
	if (str === "nuclear")
	{
		gNuclearUsed = true;
		gHydroUsed = false;
		gSolarUsed = false;
		powerUsed = gNuclearUsed;
		supplyDisplay();
		if (gPowerlvl > 12)
		{
		    gPowerlvl = 12;
			powerDisplay();
		}
		if (gSpeedlvl > 14)
		{
			gSpeedlvl = 14;
			speedDisplay();
		}
		if (gStructurelvl > 4)
		{
			gStructurelvl = 4;
			structureDisplay();
		}
	}
	if (str === "solar")
	{
		gSolarUsed = true;
	    gNuclearUsed = false;
		gHydroUsed = false;
		powerUsed = gSolarUsed;
		supplyDisplay();
		if (gPowerlvl > 10)
		{
		    gPowerlvl = 10;
			powerDisplay();
		}
		if (gSpeedlvl > 10)
		{
			gSpeedlvl = 10;
			speedDisplay();
		}
		if (gStructurelvl > 10)
		{
			gStructurelvl = 10;
			structureDisplay();
		}
	}
}
let supplyDisplay = () =>
{
	let powerType = document.getElementById("powerSupply");
	if (gHydroUsed)
	{
		powerType.innerHTML = "Power Type: Hydro";
		powerType.style.color = "#3de5f5";
	}
	if (gNuclearUsed)
	{
		powerType.innerHTML = "Power Type: Nuclear";
		powerType.style.color = "#d48506";
	}
	if (gSolarUsed)
	{
		powerType.innerHTML = "Power Type: Solar";
        powerType.style.color = "#eaed18";		
	}
}
let changeImg1 = () =>
{
	let characterName = document.getElementById("name");
	let image = document.getElementById("chassisImg");
	image.innerHTML = "<img src = 'sentinelPrime.png'>";
	characterName.innerHTML = "Chassis: Sentinel Prime";
	gRobotSelected = true;
}
let changeImg2 = () =>
{
	let characterName = document.getElementById("name");
	let image = document.getElementById("chassisImg");
	image.innerHTML = "<img src = 'optimusPrime.png'>";
	characterName.innerHTML = "Chassis: Optimus Prime";
	gRobotSelected = true;
}
let changeImg3 = () =>
{
	let characterName = document.getElementById("name");
	let image = document.getElementById("chassisImg");
	image.innerHTML = "<img src = 'megatron.png'>";
	characterName.innerHTML = "Chassis: Megatron";
	gRobotSelected = true;
}
let changeImg4 = () =>
{
	let characterName = document.getElementById("name");
	let image = document.getElementById("chassisImg");
	image.innerHTML = "<img src = 'shockwave.png'>";
	characterName.innerHTML = "Chassis: Shockwave";
	gRobotSelected = true;
}
let changeImg5 = () =>
{
	let characterName = document.getElementById("name");
    let image = document.getElementById("chassisImg");
	image.innerHTML = "<img src = 'lockdown.png'>";
    characterName.innerHTML = "Chassis: Lockdown";
	gRobotSelected = true;
}
let finalize = () =>
{
	let images = document.getElementById("img");
	let b1 = document.getElementById("buttons1");
	let b2 = document.getElementById("buttons2");
	let b3 = document.getElementById("buttons3");
	let b4 = document.getElementById("buttons4");
	let b5 = document.getElementById("buttons5");
	let b6 = document.getElementById("buttons6");
	let b7 = document.getElementById("buttons7");
    let characteristics = document.getElementById("name2");
	let open1 = document.getElementById("opening");
	let open2 = document.getElementById("opening2");
	let finishButton = document.getElementById("finish");
	if (gRobotSelected)
	{
		images.innerHTML = "";
		b1.innerHTML = "";
		b2.innerHTML = "";
		b3.innerHTML = "";
		b4.innerHTML = "";
		b5.innerHTML = "";
	    b6.innerHTML = "";
		b7.innerHTML = "";
		characteristics.innerHTML = "Characteristics";
		open1.innerHTML = "";
		open2.innerHTML = "";
	}
	else
	{
		finishButton.innerHTML = "Finalize (Select a robot first!)";
	}
}