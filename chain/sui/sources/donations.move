module donations::donations {
    use sui::tx_context::{TxContext};
    use sui::event;
    struct DonationEvent has copy, drop, store { donor: address, amount: u64 }
    public entry fun donate(amount: u64, ctx: &mut TxContext) {
        let donor = tx_context::sender(ctx);
        event::emit(DonationEvent { donor, amount });
    }
}
