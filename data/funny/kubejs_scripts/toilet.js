BlockEvents.rightClicked('funny:toilet', event => {
    let block = event.block;
    let entity = event.entity;
    let seat = entity.level.createEntity('minecraft:item_display')
    seat.tags.add('funny.seat');
    seat.setPosition(block.x + 0.5, block.y + 0.25, block.z + 0.5);
    seat.spawn();
    entity.startRiding(seat);
});

EntityEvents.spawned('minecraft:item_display', event => {
    let entity = event.entity;
    let is_seat = entity.tags.contains('funny.seat');
    if (is_seat) {
        entity.server.schedule(1, isSeat);
    };

    function isSeat() {
        if (!entity.isAlive()) return;
        if (entity.passengers.isEmpty()) {
            entity.kill();
        }
        entity.server.schedule(1, isSeat);
    };
});