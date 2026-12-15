module

public import EpsNetsAnalysis.Transversals.Lattice.Dots

@[expose] public section

namespace EpsNets3D.Transversals.Lattice
noncomputable section
open scoped Classical
open Finset Real

open Physical Cell
variable {J : Type}

/-- 将普通点、核心和接合处的单个指定列连接成一条路径。 -/
inductive Route : Track → J → J → Cell J → Prop
  | two {a z b : J} (X : Dot a z) (Y : Dot z b) :
    Route .two a b (X.cell.splice Y.cell z)
  | three {a z w b : J} (X : Dot a z) (Y : Dot z w) (Z : Dot w b) :
    Route .three a b ((X.cell.splice Y.cell z).splice Z.cell w)
  | insert (f : Fitting) (lab : ℕ → J) :
    Route (.insert f) (lab f.left) (lab f.right) (f.data.mapped lab)
  | join {t u : Track} {a z b : J} {X Y : Cell J} (L : Route t a z X) (R : Route u z b Y) :
    Route (.join t u) a b (X.splice Y z)

namespace Route

variable {t : Track} {l r : J} {X : Cell J}

theorem read (h : Route t l r X) {S : Finset J} (g : Hit X.rows S) :
    t.Reading (Cell.val S l) (Cell.val S r) (X.pay S) := by
  induction h with
  | two A B =>
    rw [hit_splice] at g
    rw [Track.Reading,splice_pay]
    exact ⟨_,_,_,A.read g.1,B.read g.2,rfl⟩
  | three A B C =>
    rw [hit_splice,hit_splice] at g
    rw [Track.Reading,splice_pay,splice_pay]
    exact ⟨_,_,_,_,_,A.read g.1.1,B.read g.1.2,C.read g.2,rfl⟩
  | insert f lab =>
    rw [Track.Reading]
    exact ⟨_,fun _ => val_nonneg _ _,f.data.mapped_hit lab g,rfl,rfl,
      f.data.mapped_pay lab S⟩
  | join _ _ ih ik =>
    rw [hit_splice] at g
    rw [Track.Reading,splice_pay]
    exact ⟨_,_,_,ih g.1,ik g.2,rfl⟩

def enable (j : J) (b : Bool) : Finset J := if b then {j} else ∅

theorem count_enable (j : J) (b : Bool) : (enable j b).card = b.toNat := by
  cases b <;> simp [enable]

theorem use_enable {j : J} {b : Bool} (h : b = true) : j ∈ enable j b := by
  simp [h,enable]

private theorem active_pair {a b : Bool} {i p q : ℕ}
    (h : i ∈ Chart.bitSet p a ∪ Chart.bitSet q b) :
    (i = p ∧ a = true) ∨ (i = q ∧ b = true) := by
  cases a <;> cases b <;> simp_all [Chart.bitSet]

theorem write (h : Route t l r X) {a b : Bool} {c : ℕ} (p : t.Plan a b c) :
    ∃ S : Finset J, S.card ≤ c ∧ ∀ U : Finset J, S ⊆ U →
       (a = true → l ∈ U) → (b = true → r ∈ U) → Hit X.rows U := by
  induction h generalizing a b c with
  | @two l z r A B =>
    rw [Track.Plan] at p
    obtain ⟨d,hl,hr,rfl⟩ := p
    refine ⟨enable z d, (count_enable _ _).le, ?_⟩
    intro U hu ha hb
    have hd : d = true → z ∈ U := fun m => hu (use_enable m)
    exact hit_splice.mpr ⟨A.write (hl.imp ha hd), B.write (hr.imp hd hb)⟩
  | @three l z w r A B C =>
    rw [Track.Plan] at p
    obtain ⟨d,e,hl,hm,hr,rfl⟩ := p
    refine ⟨enable z d ∪ enable w e, ?_, ?_⟩
    · simpa only [count_enable] using card_union_le (enable z d) (enable w e)
    intro U hu ha hb
    have hd : d = true → z ∈ U := fun m => hu (mem_union_left _ (use_enable m))
    have he : e = true → w ∈ U := fun m => hu (mem_union_right _ (use_enable m))
    exact hit_splice.mpr ⟨hit_splice.mpr ⟨A.write (hl.imp ha hd), B.write (hm.imp hd he)⟩,
      C.write (hr.imp he hb)⟩
  | insert f lab =>
    rw [Track.Plan] at p
    have bound : ∀ i ∈ Chart.bitSet f.left a ∪ Chart.bitSet f.right b, i < f.data.width := by
      intro i hi
      refine (Chart.dual_witness f.checked ?_).1
      rw [f.ports]
      rcases active_pair hi with ⟨rfl,_⟩ | ⟨rfl,_⟩ <;> simp
    obtain ⟨S,n,hs⟩ := f.data.mapped_plan lab p bound
    refine ⟨S,n,?_⟩
    intro U hu ha hb
    apply hs U hu
    intro i hi
    rcases active_pair hi with ⟨rfl,m⟩ | ⟨rfl,m⟩
    · exact ha m
    · exact hb m
  | @join t u l z r X Y _ _ il ir =>
    rw [Track.Plan] at p
    obtain ⟨d,q,s,pl,pr,rfl⟩ := p
    obtain ⟨L,nl,hl⟩ := il pl
    obtain ⟨R,nr,hr⟩ := ir pr
    refine ⟨L ∪ enable z d ∪ R, ?_, ?_⟩
    · apply (card_union_le _ _).trans
      exact add_le_add ((card_union_le _ _).trans (add_le_add nl (count_enable _ _).le)) nr
    intro U hu ha hb
    have hd : d = true → z ∈ U := fun m =>
      hu (mem_union_left _ (mem_union_right _ (use_enable m)))
    exact hit_splice.mpr
      ⟨hl U (fun _ m => hu (mem_union_left _ (mem_union_left _ m))) ha hd,
       hr U (fun _ m => hu (mem_union_right _ m)) hd hb⟩

theorem wire (h : Route t l r X) {a b : Bool} {c : ℕ} (p : t.via a b c) :
    ∃ S : Finset J, S.card ≤ c ∧ Hit X.rows S ∧ (a = true → l ∈ S) ∧ (b = true → r ∈ S) := by
  obtain ⟨n,plan,rfl⟩ := p
  obtain ⟨T,ht,q⟩ := h.write plan
  let S := enable l a ∪ T ∪ enable r b
  have ha : a = true → l ∈ S := fun m => mem_union_left _ (mem_union_left _ (use_enable m))
  have hb : b = true → r ∈ S := fun m => mem_union_right _ (use_enable m)
  exact ⟨S, (card_union_le _ _).trans (add_le_add
    ((card_union_le _ _).trans (add_le_add (count_enable _ _).le ht)) (count_enable _ _).le),
    q S (fun _ m => mem_union_left _ (mem_union_right _ m)) ha hb, ha, hb⟩

end Route

end
end EpsNets3D.Transversals.Lattice
