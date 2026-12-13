module

public import EpsNetsAnalysis.Transversals.Parity.Split

@[expose] public section

namespace EpsNets3D.Transversals.Parity
noncomputable section
open scoped Classical
open Finset

variable {I E : Type} {H : Hyper I E} {s R : ℕ} {A B J : Finset I} {F G : Finset E}
variable {K : Finset I} {b u : E → Bit} {x : I → Bit} {z : E → ℝ}
variable {k r T : ℕ} {cuts : Bool}

variable [Fintype E] {γ : E → ℤ} {v : I → Bit} {y : E → ℝ}

theorem State.after_pin (st : State H b s T cuts k (r+1) A F x z)
    (small : (active γ z).card < T)
    (seed : B.card ≤ A.card + 1) (ng : Maximal H s B G) (sub : F ⊆ G)
    (p : Choice (extra γ G z) z y)
    (t : Extends H (region H A F) (G \ F) b (readBit ∘ y) x v) :
    State H b s T cuts (k+1) r B G v y := by
  have fixed (e) (he : e ∈ G) : y e = val (code H b v e) := by
    by_cases ef : e ∈ F
    · have n : e ∉ extra γ G z := fun h => extra_free h (st.pin_internal ef)
      rw [p.2 _ n,st.fixed e ef,code_agree (x := v) (y := x) (e := e) (H := H) b
        (fun i hi => t.1 i (row_in H A ef hi))]
    · rw [t.2 _ (mem_sdiff.mpr ⟨he,ef⟩)]
      exact (val_pin (extra_pin p (Or.inr he))).symm
  refine ⟨seed.trans (Nat.add_le_add_right st.seeds _),ng,fixed,p.box st.box,?_,?_,?_⟩
  · intro e ne
    have a := p.2 e (fun h => ne (p.1 e h))
    rw [a] at ne ⊢
    exact st.idle.interval e ne
  · intro cut
    have incl : zeros G y ⊆ zeros F z ∪ active γ z := by
      intro e he
      obtain ⟨_,n,t⟩ := mem_filter.mp he
      by_cases a : e ∈ active γ z
      · exact mem_union_right _ a
      have h : e ∉ extra γ G z := fun h => n (mem_filter.mp ((mem_union.mp h).resolve_left a)).1
      exact mem_union_left _ (mem_filter.mpr ⟨mem_univ _,fun ef => n (sub ef),(p.2 _ h).symm.trans t⟩)
    apply le_trans ((card_le_card incl).trans (card_union_le _ _))
    rw [Nat.add_mul,one_mul]
    exact Nat.add_le_add (st.count cut) (by omega)
  · intro cut e
    have h := st.exact cut e
    exact (p.2 e (fun a => extra_free a (Or.inl h))).trans h

variable [Fintype I]

/-- 小支撑分裂中给残差赋值，再对解空间求平均。
新固定为零且仍在闭包外的行只能来自非零系数的自由行。 -/
theorem State.small_branch (st : State H b s T cuts k (r+1) A F x z)
    (q : Setup H s R T cuts) (kr : k < R) {C : Set (Space I E)}
    (prev : ∀ B G v y, State H b s T cuts (k+1) r B G v y →
      (paint (region H B G) v,y) ∈ C)
    (π : I → ℤ) (d : ℤ) (small : (active γ z).card < T) :
    (paint (region H A F) x,z) ∈ branch C π γ d := by
  obtain ⟨B,G,seed,ng,sub,incl,ev⟩ := new_seed q.expansion q.space st.closed
    (st.seeds.trans_lt kr) (fun i => (π i : Bit))
  have solv : Solvable H (region H A F) (G \ F) := by
    apply st.closed.free (disjoint_left.mpr fun _ h v => (mem_sdiff.mp v).2 h)
    rw [Nat.add_comm,card_sdiff_add_card_eq_card sub]
    exact ng.cap
  have cv : Convex ℝ (branch C π γ d) := convex_convexHull _ _
  apply pin_mix (extra γ G z) st.box cv
  intro y p
  apply solv.mix (b := b) (u := readBit ∘ y) incl cv
  intro v t
  apply subset_convexHull
  exact ⟨prev _ _ _ _ (st.after_pin small seed ng sub p t),
    fixed_side ev v (fun _ c => extra_pin p (Or.inl c)) d⟩

end
end EpsNets3D.Transversals.Parity
