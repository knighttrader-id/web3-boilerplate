module donations::donations {
    use std::signer; use std::event;
    struct DonationEvent has copy, drop, store { donor: address, amount: u64 }
    struct DonationStore has key { events: event::EventHandle<DonationEvent> }
    public entry fun donate(account: &signer, amount: u64) {
        let addr = signer::address_of(account);
        event::emit_event(&mut borrow_global_mut<DonationStore>(addr).events, DonationEvent { donor: addr, amount });
    }
}
