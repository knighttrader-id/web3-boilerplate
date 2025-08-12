(define-public (donate)
  (begin (print {donor: tx-sender, amount: u1}) (ok "donated")))
(define-read-only (get-balance) (ok u0))
