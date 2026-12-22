const INTERACTION_RANGE = 48;

function reportCollision(player, message) {
  player.collisionFeedback = message;
  player.collisionTimer = 0.8;
}

export function getPlayerBounds(player) {
  return {
    x: player.x - player.width / 2,
    y: player.y - player.height,
    width: player.width,
    height: player.height,
  };
}

export function intersects(first, second) {
  return (
    first.x < second.x + second.width &&
    first.x + first.width > second.x &&
    first.y < second.y + second.height &&
    first.y + first.height > second.y
  );
}

function getSolidObjects(level) {
  return [
    ...(level.walls ?? []),
    ...(level.objects ?? []).filter((object) => object.solid),
  ];
}

function getPlatforms(level) {
  return (level.platforms ?? [])
    .filter((platform) => platform.active !== false)
    .map((platform) => ({
      ...platform,
      height: platform.height ?? 10,
    }));
}

export function resolveHorizontalCollision(player, deltaSeconds, level) {
  player.x += player.velocityX * deltaSeconds;
  player.x = Math.max(
    player.width / 2,
    Math.min(960 - player.width / 2, player.x),
  );

  const obstacles = getSolidObjects(level);
  const supportSurfaces = [...obstacles, ...getPlatforms(level)];
  const bounds = getPlayerBounds(player);
  for (const obstacle of obstacles) {
    if (!intersects(bounds, obstacle)) {
      continue;
    }

    if (player.velocityX > 0) {
      player.x = obstacle.x - player.width / 2;
      reportCollision(player, "BARRIER CONTACT");
    } else if (player.velocityX < 0) {
      player.x = obstacle.x + obstacle.width + player.width / 2;
      reportCollision(player, "BARRIER CONTACT");
    }
    player.velocityX = 0;
    break;
  }

  if (
    player.grounded &&
    !supportSurfaces.some(
      (obstacle) =>
        Math.abs(player.y - obstacle.y) < 0.01 &&
        player.x + player.width / 2 > obstacle.x &&
        player.x - player.width / 2 < obstacle.x + obstacle.width,
    )
  ) {
    player.grounded = false;
  }
}

export function resolveVerticalCollision(player, deltaSeconds, level) {
  const previousY = player.y;
  const previousVelocityY = player.velocityY;
  const obstacles = getSolidObjects(level);
  const platforms = getPlatforms(level);
  const wasGrounded = player.grounded;

  if (!player.grounded) {
    player.velocityY += 1700 * deltaSeconds;
  }

  let nextY = player.y + player.velocityY * deltaSeconds;
  const bounds = getPlayerBounds({ ...player, y: nextY });
  let contact = null;

  if (player.velocityY >= 0) {
    for (const obstacle of [...obstacles, ...platforms]) {
      if (
        bounds.x + bounds.width > obstacle.x &&
        bounds.x < obstacle.x + obstacle.width &&
        previousY <= obstacle.y &&
        nextY >= obstacle.y &&
        (!contact || obstacle.y < contact.y)
      ) {
        contact = obstacle;
      }
    }

    if (contact) {
      nextY = contact.y;
      player.velocityY = 0;
      player.grounded = true;
      if (!wasGrounded && previousVelocityY > 0) {
        reportCollision(player, "PLATFORM CONTACT");
      }
    } else {
      player.grounded = false;
    }
  } else {
    for (const obstacle of obstacles) {
      const obstacleBottom = obstacle.y + obstacle.height;
      if (
        bounds.x + bounds.width > obstacle.x &&
        bounds.x < obstacle.x + obstacle.width &&
        previousY - player.height >= obstacleBottom &&
        nextY - player.height <= obstacleBottom &&
        (!contact || obstacleBottom > contact.y + contact.height)
      ) {
        contact = obstacle;
      }
    }

    if (contact) {
      nextY = contact.y + contact.height + player.height;
      player.velocityY = 0;
      reportCollision(player, "CEILING CONTACT");
    }
    player.grounded = false;
  }

  if (nextY < player.height) {
    nextY = player.height;
    player.velocityY = 0;
    reportCollision(player, "CEILING CONTACT");
  }

  player.y = nextY;
  return Boolean(contact);
}

export function findNearbyInteractiveObject(player, objects) {
  const bounds = getPlayerBounds(player);
  let nearestObject = null;
  let nearestDistance = Infinity;

  for (const object of objects) {
    if (!object.interactive) {
      continue;
    }

    const expandedBounds = {
      x: object.x - INTERACTION_RANGE,
      y: object.y - INTERACTION_RANGE,
      width: object.width + INTERACTION_RANGE * 2,
      height: object.height + INTERACTION_RANGE * 2,
    };
    if (!intersects(bounds, expandedBounds)) {
      continue;
    }

    const distance = Math.abs(player.x - (object.x + object.width / 2));
    if (distance < nearestDistance) {
      nearestDistance = distance;
      nearestObject = object;
    }
  }

  return nearestObject;
}
