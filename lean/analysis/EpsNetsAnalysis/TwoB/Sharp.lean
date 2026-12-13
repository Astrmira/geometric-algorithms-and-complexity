module

public import EpsNetsAnalysis.TwoB.BucketNet

@[expose] public section

namespace EpsNets3D.TwoB
noncomputable section
open scoped Classical
open Finset


open Upper

variable {l h c ε : ℝ}

/-- 与线性界取反定理使用同一个范围族。 -/
theorem fixed_bucket_upper (hl : 0 < l) (lh : l < h) :
    ∃ C : ℝ, 0 < C ∧ ∀ ε : ℝ, 0 < ε → ∀ P : Finset (ℝ × ℝ), P.Nonempty →
      ∃ N, StrongNetAtLeast (fun (E : {E : SemiAxisEllipse2 ℝ //
            l*E.b ≤ E.a ∧ E.a ≤ h*E.b}) p => E.val.contains p) ε P N ∧
        (N.card : ℝ) ≤ C*invAck (1/ε)/ε := by
  obtain ⟨C,d,g⟩ := net_window hl lh
  refine ⟨C,d,?_⟩
  intro ε a P n
  obtain ⟨N,⟨sub,q⟩,b⟩ := g ε a P n
  refine ⟨N,⟨sub,?_⟩,b⟩
  intro E e
  have v : windowHit (h := h) (l := l) (E,false) = E.val.contains :=
    funext fun p => propext (radial_lt _ _)
  obtain ⟨p,m,x⟩ := q (E,false) (by rwa [v])
  exact ⟨p,m,(radial_lt _ _).mp x⟩

theorem fat_upper (hc : 1 < c) :
    ∃ C : ℝ, 0 < C ∧ ∀ ε : ℝ, 0 < ε → ∀ P : Finset (ℝ × ℝ), P.Nonempty →
      ∃ N, StrongNetAtLeast (fun (E : {E : SemiAxisEllipse2 ℝ // E.isFat c}) p =>
            E.val.contains p) ε P N ∧ (N.card : ℝ) ≤ C*invAck (1/ε)/ε := by
  have u : 0 < c := lt_trans zero_lt_one hc
  have e : 1/c < c := lt_trans ((div_lt_one u).mpr hc) hc
  obtain ⟨C,d,g⟩ := fixed_bucket_upper (one_div_pos.mpr u) e
  refine ⟨C,d,?_⟩
  intro ε a P n
  obtain ⟨N,⟨s,q⟩,b⟩ := g ε a P n
  refine ⟨N,⟨s,?_⟩,b⟩
  intro E
  have l : 1/c*E.val.b ≤ E.val.a := by
    rw [div_mul_eq_mul_div,one_mul,div_le_iff₀ u,mul_comm]
    exact E.property.2
  exact q ⟨E.val,l,E.property.1⟩

/-- 两端使用同一个逆函数。上界一张网同时管开闭椭圆。
下界在同一批输入点上分别针对开、闭范围，且轴比严格在桶内部、共同包含原点。 -/
theorem sharp_bucket (hl : 0 < l) (lh : l < h) :
    ∃ C : ℝ, 0 < C ∧ ∀ ε : ℝ, 0 < ε → ε < 1 →
      (∀ P : Finset (ℝ × ℝ), P.Nonempty →
        ∃ N, StrongNetAtLeast (windowHit (l := l) (h := h)) ε P N ∧
          (N.card : ℝ) ≤ C*invAck (1/ε)/ε) ∧
      (∃ P : Finset (ℝ × ℝ), P.Nonempty ∧
        ∀ N, (StrongNet (inside (lo := l) (hi := h)) ε P N ∨
              StrongNet (closedInside (lo := l) (hi := h)) ε P N) →
          (invAck (1/ε) : ℝ) < 1600000*ε*N.card) := by
  obtain ⟨C,hC,u⟩ := net_window hl lh
  exact ⟨C,hC,fun ε a b => ⟨u ε a,bucket_both hl lh a b⟩⟩

end
end EpsNets3D.TwoB
