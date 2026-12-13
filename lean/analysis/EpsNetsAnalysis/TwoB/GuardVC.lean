module

public import EpsNetsAnalysis.TwoB.MarkedCap
public import EpsNetsAnalysis.GrowthGeometry

@[expose] public section

namespace EpsNets3D.TwoB.Upper
noncomputable section
open scoped Classical
open Finset

variable {P X V : Type} [Fintype X] {I S : Finset V} {C B : V → P → Prop} {U : V → X → Prop}
  {k r A L : ℕ} {G : V → Finset P}


open SampleBound

omit [Fintype X] in
theorem growth_copies {d : ℕ} (g : Growth B d) (p : X → P) : Growth (liftRows p B) d := by
  intro m hm x
  exact g m hm (p ∘ x)

omit [Fintype X] in
theorem growth_fixed (W : X → Prop) : Growth (fun (_ : V) => W) 0 := by
  intro m _ x
  rw [pow_zero]
  apply card_le_one.mpr
  intro s hs t ht
  obtain ⟨i,e⟩ := (mem_filter.mp hs).2
  obtain ⟨j,f⟩ := (mem_filter.mp ht).2
  exact e.symm.trans f

omit [Fintype X] in
theorem growth_suffix (g : Growth U 8) (W : X → Prop) (z : X → ℝ) (s : V → ℝ) :
    Growth (fun i x => W x ∧ U i x ∧ s i ≤ z x) 25 := by
  let R := fun (i : V) (x : ℝ × ℝ) => x.1 < s i
  have e : Growth R 5 := by
    apply halfplane
    exact fun i => ⟨-1,0,s i,fun p => by unfold R; constructor <;> intro <;> linarith⟩
  have f := growth_copies e (fun x => (z x, (0:ℝ)))
  have d : Growth (fun i x => s i ≤ z x) 5 := by
    simpa only [liftRows,R,not_lt] using f.neg
  exact ((growth_fixed W).both (g.both d)).weaken (by decide)

def vcBudget (D : ℕ) := ⌈upper (1/(2*(D:ℝ)))⌉₊

/-- 单列上取网，只针对交量达到给定整数比例的列。 -/
theorem bigGuards {D : ℕ} (g : Growth U 25) (h : Band U I k) (d : 0 < D) :
    ∃ G : V → Finset X, ∀ i ∈ I, (G i).card ≤ vcBudget D ∧ Meets U i (G i) ∧
      ∀ j, k ≤ D*(col U i ∩ col U j).card → Meets U j (G i) := by
  let ε : ℝ := 1/(2*(D:ℝ))
  have ep : 0 < ε := by unfold ε; positivity
  have dj : (1:ℝ) ≤ D := by exact_mod_cast d
  have eu : ε ≤ 1 := (div_le_iff₀ (by positivity)).mpr (by linarith)
  suffices ∀ i, ∃ T : Finset X, i ∈ I → T.card ≤ vcBudget D ∧ Meets U i T ∧
      ∀ j, k ≤ D*(col U i ∩ col U j).card → Meets U j T by
    choose G H using this
    exact ⟨G,H⟩
  intro i
  by_cases a : i ∈ I
  · obtain ⟨T,N,b⟩ := g.net ep eu (col U i) (card_pos.mp (h.pos.trans_le (h.lo i a)))
    have hit (j) (c : k ≤ D*(col U i ∩ col U j).card) : Meets U j T := by
      apply N.2
      have v : (col U i).filter (U j) = col U i ∩ col U j := by ext x; simp
      rw [v,show ε = 1/(2*D) from rfl,div_mul_eq_mul_div,one_mul]
      apply (div_le_iff₀ (by positivity)).mpr
      exact_mod_cast (show (col U i).card ≤ (col U i ∩ col U j).card*(2*D) by
        linarith only [c,h.hi i a])
    exact ⟨T,fun _ => ⟨Nat.cast_le.mp (b.trans (Nat.le_ceil _)),
      hit i (by rw [inter_self]; exact (h.lo i a).trans (Nat.le_mul_of_pos_left _ d)),hit⟩⟩
  · exact ⟨∅,fun e => False.elim (a e)⟩

omit [Fintype X] in
theorem project_hit (p : X → P) {T : Finset X} {i : V}
    (s : ∀ x, U i x → C i (p x)) (m : Meets U i T) : Meets C i (T.image p) := by
  obtain ⟨x,hx,v⟩ := m
  exact ⟨p x,mem_image_of_mem _ hx,s x v⟩

theorem meets_in {T T' : Finset P} {i : V} (s : T ⊆ T') (m : Meets C i T) :
    Meets C i T' := by
  obtain ⟨x,hx,v⟩ := m
  exact ⟨x,s hx,v⟩

theorem apart_small {D : ℕ} (sep : Apart C G S)
    (hit : ∀ i ∈ S, ∀ j ∈ S, k ≤ D*(col U i ∩ col U j).card → Meets C j (G i)) :
    ∀ i ∈ S, ∀ j ∈ S, i ≠ j → D*(col U i ∩ col U j).card < k := by
  intro i hi j hj ne
  by_contra! h
  exact (sep i hi j hj ne).elim (fun t => t (hit i hi j hj h))
    (fun t => t (hit j hj i hi (by rwa [inter_comm])))

theorem apart_mono {G' : V → Finset P} (sep : Apart C G S)
    (s : ∀ i ∈ S, G' i ⊆ G i) : Apart C G' S := by
  intro i hi j hj ne
  exact (sep i hi j hj ne).imp (fun h w => h (meets_in (s _ hi) w))
    (fun h w => h (meets_in (s _ hj) w))

end
end EpsNets3D.TwoB.Upper
