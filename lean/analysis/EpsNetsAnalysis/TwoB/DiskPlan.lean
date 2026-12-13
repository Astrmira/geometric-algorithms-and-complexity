module

public import EpsNetsAnalysis.TwoB.Sharp

@[expose] public section

namespace EpsNets3D.TwoB.Upper
noncomputable section
open scoped Classical
open Finset


/-- 对圆盘消去共同的二次部分。 -/
def powerDisk (E : Ell) (p : Pt) := (p.1-E.cx)^2 + (p.2-E.cy)^2 - E.a^2

def Round (E : Ell) := E.a = E.b

variable {E F : Ell} {p q u v z : Pt}

theorem Round.normal (h : Round E) : Normal E :=
  ⟨h.ge,by unfold Round at h; linarith only [h,E.b_pos]⟩

theorem Round.cost (h : Round E) (p : Pt) :
    powerDisk E p = (radialSq E p-1) * E.a^2 := by
  have i := E.a_pos
  unfold Round at h
  unfold radialSq powerDisk
  rw [← h]
  field_simp

theorem Round.gap (e : Round E) (f : Round F) (a : radialSq E p < 1) (b : 1 < radialSq F p) :
    powerDisk E p < powerDisk F p := by
  rw [e.cost,f.cost]
  exact (mul_neg_of_neg_of_pos (sub_neg.mpr a) (pow_pos E.a_pos _)).trans
    (mul_pos (sub_pos.mpr b) (pow_pos F.a_pos _))

theorem Segment.gap (s : Segment p q z)
    (a : powerDisk E p < powerDisk F p) (b : powerDisk E q < powerDisk F q) :
    powerDisk E z < powerDisk F z := by
  obtain ⟨_,r,l,m,rfl⟩ := s
  have u := mul_lt_mul_of_pos_left a (sub_pos.mpr m)
  have v := mul_lt_mul_of_pos_left b l
  simp only [powerDisk,blend] at u v ⊢
  linarith only [u,v]

variable {X V : Type} {I S : Finset V} {U : V → X → Prop} {d : V → Ell}
  {x : X → Pt} {k : ℕ}

theorem Model.disks (h : Model U I d x) (r : ∀ i, Round (d i)) :
    Colorable U I id x (fun _ => ()) := by
  intro _
  refine ⟨h.x,?_,?_⟩
  · intro i hi a b c f g s
    have v := (group_in.mp hi).1
    by_contra e
    exact (h.no _ v c e).not_ge (s.contains (h.yes _ v a f) (h.yes _ v b g)).le
  · intro i hi j hj a b c q w m n u v s t
    have p := (group_in.mp hi).1
    have l := (group_in.mp hj).1
    have ij (a) (e : DS.Flag U U i j a) := (r i).gap (r j) (h.yes _ p a e.1) (h.no _ l a e.2)
    have ji (a) (e : DS.Flag U U j i a) := (r j).gap (r i) (h.yes _ l a e.1) (h.no _ p a e.2)
    exact False.elim ((s.gap (ij a m) (ij b n)).not_ge (t.gap (ji c u) (ji q v)).le)

def diskA := crowdA (Fintype.card Unit)
def diskΓ := crowdΓ (Fintype.card Unit)

variable [Fintype X]

/-- 每列单独一组，组数费用已经覆盖全部关联，因此无需有序标记与三阶界。 -/
theorem Model.disk_stop (h : Model U I d x) (r : ∀ i, Round (d i))
    (b : Band U I k) (s : S ⊆ I) (small : Sparse U S k diskΓ)
    (a : Large U S k diskA) : False := by
  have g : 32*population U S id ≤ diskA*Fintype.card X := (h.disks r).pop b s small a
  have v := sum_le_sum (s := S) (fun i hi => b.lo i (s hi))
  rw [sum_const,smul_eq_mul,← sum_deg] at v
  have m : population U S id = ∑ x, deg U S x := by simp [population,deg]
  rw [m] at g
  have p : 0 < diskA*Fintype.card X := Nat.mul_pos (crowd_pos _) b.ne
  linarith only [a.lo,p,v,g]

theorem Model.disk_guards (h : Model U I d x) (r : ∀ i, Round (d i))
    (b : Band U I k) (gr : SampleBound.Growth U 8) :
    ∃ G, Plan U U I G k diskA (vcBudget diskΓ) := by
  have e : 0 < diskΓ := lt_of_lt_of_le (by decide) (crowd_wide _)
  obtain ⟨G,m⟩ := bigGuards (gr.weaken (by decide)) b e
  refine ⟨G,fun i hi => (m i hi).2.1,fun i hi => (m i hi).1,?_⟩
  intro S s sep
  exact h.disk_stop r b s (apart_small sep (fun i hi j _ => (m i (s hi)).2.2 j))

variable [Fintype V] {P : Type} [Fintype P]

omit [Fintype P] in
theorem disk_strategy (q : P → Pt) (E : V → Ell) (c : V → Bool) (r : ∀ i, Round (E i))
    (size : ℕ) :
    Strategy (tableRows q E c) (tableRows q E c) I size diskA (vcBudget diskΓ) := by
  intro X _ p J _ k _ b
  obtain ⟨F,w,h,m⟩ := strict_model_ratio (q ∘ p) E c (fun i => (r i).normal) J
  have t (i) : Round (F i) := by
    have e := m i
    rw [show (E i).a = (E i).b from r i] at e
    exact mul_right_cancel₀ (E i).b_pos.ne' e
  have gr := table_growth (q ∘ p) E c (fun i => (r i).normal)
  obtain ⟨G,g⟩ := h.disk_guards t b gr
  have hit (i j) (a : Meets (tableRows (q ∘ p) E c) j (G i)) :
      Meets (tableRows q E c) j ((G i).image p) := project_hit p (fun _ => id) a
  refine ⟨fun i => (G i).image p,fun i hi => hit i i (g.self i hi),
    fun i hi => card_image_le.trans (g.size _ hi),?_⟩
  intro S s sep
  apply g.stop _ s
  exact fun i u j v n => (sep i u j v n).imp (mt (hit i j)) (mt (hit j i))

def diskCost := 8*diskA*vcBudget diskΓ

theorem disk_epsilon {ε : ℝ} (q : P → Pt) (E : V → Ell) (c : V → Bool) (r : ∀ i, Round (E i))
    (ne : 0 < Fintype.card P) (ep : 0 < ε)
    (mass : ∀ i, ε * Fintype.card P ≤ (col (tableRows q E c) i).card) :
    ∃ N, Covers (tableRows q E c) univ N ∧ ε*N.card ≤ (diskCost:ℝ) := by
  let k := ⌈ε*Fintype.card P⌉₊
  have hk : 0 < k := Nat.ceil_pos.mpr (by positivity)
  have u : ε*Fintype.card P ≤ k := Nat.le_ceil _
  obtain ⟨N,g,v⟩ := (disk_strategy (I := univ) q E c r (Fintype.card P)).cover
    (crowd_pos _) id hk (Nat.le_mul_of_pos_right _ hk)
    (fun i _ => Nat.ceil_le.mpr (mass i))
  have b : (N.card:ℝ)*k ≤ (diskCost:ℝ)*Fintype.card P := by exact_mod_cast v
  refine ⟨N,g,le_of_mul_le_mul_right ?_ (show (0:ℝ) < Fintype.card P by positivity)⟩
  rw [mul_comm ε,mul_assoc]
  exact (mul_le_mul_of_nonneg_left u (by positivity)).trans b

end
end EpsNets3D.TwoB.Upper
