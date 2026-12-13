module

public import EpsNetsAnalysis.TwoB.GridCertificate

@[expose] public section

namespace EpsNets3D.TwoB.Integral
noncomputable section
open scoped Classical
open Finset


/-- 纯整数的可核验证书。每个成员都严格重，全部含原点，严格落在 (1,1+1/L)。 -/
structure Hard (L C t : ℕ) (X : Finset Vertex) (D : Finset Frame) : Prop where
  pos : X.Nonempty
  nonempty : D.Nonempty
  shape : ∀ E ∈ D, 0 < E.b ∧ E.b < E.a ∧ (L:ℤ)*(E.a-E.b) < E.b
  origin : ∀ E ∈ D, sign E (0,0) < 0
  strict : ∀ E ∈ D, Strict X E
  mass : ∀ E ∈ D, X.card < t * load X E
  miss : ∀ N ⊆ X, N.card ≤ C*t → ∃ E ∈ D, Misses N E

variable {L C t : ℕ}

theorem narrow_shape {E : Frame} (p : 0 < L)
    (g : Valid 1 (1+1/L) E) :
    0 < E.b ∧ E.b < E.a ∧ (L:ℤ)*(E.a-E.b) < E.b := by
  have u := g.2.2.1
  rw [one_mul] at u
  have v := g.2.2.2
  rw [add_mul,one_mul,div_mul_eq_mul_div,one_mul] at v
  have i : 0 < (L:ℝ) := by exact_mod_cast p
  have w : (E.a:ℝ) - E.b < E.b / (L:ℝ) := by linarith only [v]
  rw [lt_div_iff₀ i,mul_comm] at w
  exact ⟨g.2.1,by exact_mod_cast u,by exact_mod_cast w⟩

theorem large_gate (t C : ℕ) (q : ack (1600000*C) 3 < t) :
    1600000*C < invAck (1/(1/(t:ℝ))) := by
  rw [one_div,one_div,inv_inv]
  exact (Nat.lt_succ_self _).trans (invAck_gt.mpr (by exact_mod_cast q))

theorem tiny_budget (tp : 0 < t) (q : ack (1600000*C) 3 < t) (k : ℕ)
    (b : k ≤ C*t) : tiny (1/t) k := by
  have p : 0 < (t:ℝ) := by exact_mod_cast tp
  have u : (k:ℝ) ≤ C*(t:ℝ) := by exact_mod_cast b
  unfold tiny
  calc
    _ ≤ 1600000*(1/(t:ℝ))*(C*t) := mul_le_mul_of_nonneg_left u (by positivity)
    _ = 1600000*(C:ℝ) := by field_simp
    _ ≤ _ := by exact_mod_cast (large_gate t C q).le

theorem integer_mass (tp : 0 < t) {n m : ℕ} (v : above (1/t) n m) :
    n < t*m := by
  have p : 0 < (t:ℝ) := by exact_mod_cast tp
  rw [above,div_mul_eq_mul_div,one_mul,div_lt_iff₀ p,mul_comm] at v
  exact_mod_cast v

/-- 任取正整数 L、自然数 C 及充分大的任意整数 t，都有纯整数反例证书。 -/
theorem hard_all (p : 0 < L) (u : 1 < t) (q : ack (1600000*C) 3 < t) :
    ∃ X D, Hard L C t X D := by
  have v : (1:ℝ) < t := by exact_mod_cast u
  have tp : 0 < (t:ℝ) := zero_lt_one.trans v
  have tp' : 0 < t := by omega
  have h : (1:ℝ) < 1+1/L := lt_add_of_pos_right _ (by positivity)
  obtain ⟨X,D,c,w⟩ := integer_anchored_lower zero_lt_one h (show 0 < 1/(t:ℝ) by positivity)
    ((div_lt_one tp).mpr v)
  have m (N) (s : N ⊆ X) (b : N.card ≤ C*t) :=
    c.miss N s (tiny_budget tp' q N.card b)
  obtain ⟨E,e,_⟩ := m ∅ (empty_subset _) (by simp)
  exact ⟨X,D,c.pos,⟨E,e⟩,fun F f => narrow_shape p (c.good F f),w,c.strict,
    fun F f => integer_mass tp' (c.mass F f),m⟩

/-- 桶宽可以随 t 任意缩小，充分大的起点只取决于待否定的常数。 -/
theorem integer_counterexamples (C : ℕ) :
    ∃ T : ℕ, ∀ t : ℕ, T ≤ t → ∀ L : ℕ, 0 < L → ∃ X D, Hard L C t X D := by
  exact ⟨ack (1600000*C) 3 + 2,fun t a L b => hard_all b (by omega) (by omega)⟩

end
end EpsNets3D.TwoB.Integral
