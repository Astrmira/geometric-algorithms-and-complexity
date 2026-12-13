module

public import EpsNetsAnalysis.TwoB.OrderStrip

@[expose] public section

namespace EpsNets3D.TwoB.Upper
noncomputable section
open scoped Classical
open Finset

variable {X V : Type} [Fintype X] {I S : Finset V} {U B : V → X → Prop}
  {t D L : ℕ} {z : X → ℝ} {e i j : V} {a b : X}

def Starts (B : V → X → Prop) (I : Finset V) (z : X → ℝ) (t : ℕ) (f : V → X) :=
  ∀ i ∈ I, coreRows B z t i (f i) ∧ ∀ x, coreRows B z t i x → z (f i) ≤ z x

def tailMark (U B : V → X → Prop) (z : X → ℝ) (f : V → X) (e i : V) (x : X) :=
  B e x ∧ U i x ∧ z (f i) ≤ z x

theorem Strip.starts (s : Strip U B I z t) (h : 0 < t) (b : X) :
    ∃ f, Starts B I z t f := by
  have a (i : V) : ∃ y, i ∈ I → coreRows B z t i y ∧
      ∀ x, coreRows B z t i x → z y ≤ z x := by
    by_cases hi : i ∈ I
    · have p := s.core_mass hi
      have ne : (col (coreRows B z t) i).Nonempty := card_pos.mp (by omega)
      obtain ⟨x,hx,m⟩ := exists_min_image _ z ne
      exact ⟨x,fun _ => ⟨in_col.mp hx,fun y hy => m y (in_col.mpr hy)⟩⟩
    · exact ⟨b,fun u => False.elim (hi u)⟩
  choose f g using a
  exact ⟨f,g⟩

variable {f : V → X}

theorem Strip.right_mark (s : Strip U B I z t) (h : 0 < t) (he : e ∈ I)
    (endp : ∀ x, B e x → z x ≤ z b) (start : Starts B I z t f) (hi : i ∈ I)
    (far : farRight B z t b i) {p : X} (r : tailMark U B z f e i p) : B i p := by
  obtain ⟨x,hx⟩ := card_pos.mp (h.trans_le far)
  exact s.between _ hi _ he (f i) x p (core_mem (start _ hi).1)
    (in_col.mp (mem_filter.mp hx).1) r.1 r.2.1 r.2.2
    ((endp _ r.1).trans (before_lt hx).le)

theorem Strip.four (s : Strip U B I z t) (h : 0 < t) (he : e ∈ I)
    (endp : ∀ x, B e x → z x ≤ z b) (start : Starts B I z t f)
    (sub : S ⊆ I) (far : ∀ i ∈ S, farRight B z t b i)
    (over : ∀ i ∈ S, ∀ j ∈ S, i ≠ j → (col U i ∩ col U j).card < t) :
    DS.NoFour S z (tailMark U B z f e) (tailMark U B z f e) := by
  intro i hi j hj ne p q r w l m n fp fq fr fw
  have pos := s.overlap (sub hi) (over i hi j hj ne)
  have left := (start _ (sub hi)).1.2.1
  obtain ⟨x,hx,o,a⟩ := before_out (lt_of_lt_of_le pos
    ((show t ≤ 2*t by omega).trans left))
  obtain ⟨y,hy,v,c⟩ := before_out (pos.trans_le (far _ hi))
  have d : z b < z y := neg_lt_neg_iff.mp c
  apply s.five _ (sub hi) _ (sub hj) ne x q r w y
    (a.trans (fp.1.2.2.trans_lt l)) m n ((endp _ fw.1.1).trans_lt d)
  · exact ⟨in_col.mp hx,mt in_col.mpr o⟩
  · exact ⟨s.right_mark h he endp start (sub hj) (far _ hj) fq.1,
      fun u => fq.2 ⟨fq.1.1,u,fp.1.2.2.trans l.le⟩⟩
  · exact ⟨s.right_mark h he endp start (sub hi) (far _ hi) fr.1,
      fun u => fr.2 ⟨fr.1.1,u,fq.1.2.2.trans m.le⟩⟩
  · exact ⟨s.right_mark h he endp start (sub hj) (far _ hj) fw.1,
      fun u => fw.2 ⟨fw.1.1,u,fr.1.2.2.trans n.le⟩⟩
  · exact ⟨in_col.mp hy,mt in_col.mpr v⟩

/-- 初始修补点以整张表的交量为准，不随局部计数权变化。 -/
structure Near (U : V → X → Prop) (G : V → Finset X) (I : Finset V) (t L : ℕ) : Prop where
  size : ∀ i ∈ I, (G i).card ≤ L
  hit : ∀ i ∈ I, ∀ j ∈ I, t ≤ (col U i ∩ col U j).card → Meets U j (G i)

variable {G : V → Finset X} [Fintype V]

theorem Strip.side (s : Strip U B I z t) (h : 0 < t) (he : e ∈ I)
    (endp : ∀ x, B e x → z x ≤ z b) (size : (col B e).card ≤ 2*(128*t))
    (g : SampleBound.Growth U 8) (near : Near U G I t L)
    (d : 0 < D) (sub : S ⊆ I) (far : ∀ i ∈ S, farRight B z t b i)
    (common : ∀ i ∈ S, 128*t ≤ D*(col (coreRows B z t) e ∩ col (coreRows B z t) i).card) :
    ∃ T, Covers U S T ∧ T.card ≤ localCost L * D := by
  obtain ⟨f,a⟩ := s.starts h b
  have gr : SampleBound.Growth (tailMark U B z f e) 25 :=
    growth_suffix g (B e) z (fun i => z (f i))
  refine mixed_cover d (by omega : 0 < 128*t) gr (fun _ _ _ q => q.2.1) s.inj
    (fun i x => near.size _ (sub x)) ?_ (col B e) size ?_ ?_
  · intro T ts sep
    have ti := Subset.trans ts sub
    apply s.four h he endp a ti (fun i x => far _ (ts x))
    intro i hi j hj n
    by_contra! c
    exact (sep i hi j hj n).elim (fun w => w (near.hit i (ti hi) j (ti hj) c))
      (fun w => w (near.hit j (ti hj) i (ti hi) (by rwa [inter_comm])))
  · exact fun _ _ _ hx => in_col.mpr (in_col.mp hx).1
  · intro i hi
    apply (common i hi).trans
    apply Nat.mul_le_mul_left
    apply card_le_card
    intro x hx
    obtain ⟨p,q⟩ := mem_inter.mp hx
    exact in_col.mpr ⟨core_mem (in_col.mp p),s.sub _ (sub hi) _ (core_mem (in_col.mp q)),
      (a i (sub hi)).2 x (in_col.mp q)⟩

end
end EpsNets3D.TwoB.Upper
