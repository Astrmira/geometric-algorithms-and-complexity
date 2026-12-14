module

public import EpsNetsAnalysis.Transversals.Remaining.BandDiag
public import EpsNetsAnalysis.Transversals.Remaining.BandObstacle
public import EpsNetsAnalysis.Transversals.Remaining.BandPairs

@[expose] public section
namespace EpsNets3D.Transversals.Bands
open Finset Filter Topology
open scoped Classical
noncomputable section

variable {M t : ℕ} [NeZero M] [NeZero t]

def lastC (t : ℕ) [NeZero t] : Fin t := ⟨t-1,by have := NeZero.pos t;omega⟩

theorem to_last (a : Fin t) : a ≤ lastC t := by
  show a.val ≤ t-1
  omega

def imagePt (M t : ℕ) (z h S : ℝ) : Index M t → Pt := stretch S h ∘ base z

def Stops (F : Index M t → Pt) (i j k : Fin M) (a b : Fin t) :=
  ∀ B : Ball, B.contains (F (i,a)) → B.contains (F (j,b)) →
    ¬ B.contains (F (i,0)) → ¬ B.contains (F (i,lastC t)) → ¬ B.contains (F (k,0)) → False

theorem large_coef {i j k : Fin M} (h : i < j) :
    4*(i.val:ℝ)^2 < K0 M*(4*i.val+((j.val:ℝ)-i.val)+((k.val:ℝ)-i.val)) := by
  have q : (i.val:ℝ) < M := by exact_mod_cast i.isLt
  have p : 0 ≤ (i.val:ℝ) := by positivity
  have r := clt h
  have b : (0:ℝ) < M := by exact_mod_cast NeZero.pos M
  have u : 0 < (j.val:ℝ) := p.trans_lt r
  unfold K0
  nlinarith [mul_pos b u,mul_nonneg b.le (show (0:ℝ) ≤ k.val by positivity),
    mul_nonneg (sub_nonneg.mpr q.le) p]

theorem stops_generic (i j k : Fin M) (a b : Fin t) (h : i < j) (e : k ≠ i)
    (v : k < j ∨ k = j ∧ 0 < b) (l : 0 < a) (r : a < lastC t) :
    Near (fun z h => ∀ S : ℝ, 0 < S → Stops (imagePt M t z h S) i j k a b) := by
  have K : 0 < K0 M := by unfold K0;have := NeZero.pos M;positivity
  have ha : 0 < (a.val:ℝ) := by exact_mod_cast (show 0 < a.val from l)
  have hm : (a.val:ℝ) < (lastC t).val := clt r
  have he := sub_ne_zero.mpr (ct e)
  have hd := sub_pos.mpr (clt h)
  have W : ∀ᶠ z in 𝓝[>] (0:ℝ), Good (K0 M) i.val ((j.val:ℝ)-i.val) ((k.val:ℝ)-i.val)
      (lastC t).val a.val (z*b.val) z := by
    rcases v with vk|⟨rfl,vk⟩
    · exact good_off (large_coef h) hd he (sub_lt_sub_right (clt vk) _) ha hm
    · exact good_on (by have j := coefficient (ne_of_lt h);unfold coeff at j;linarith) K hd ha hm
        (by exact_mod_cast (show 0 < b.val from vk))
  unfold Near
  filter_upwards [W] with z w
  filter_upwards [w.block he K ha hm] with h q
  intro S s B x y o u V
  obtain ⟨L,tst⟩ := from_ball s B
  specialize q L
  rw [add_sub_cancel,add_sub_cancel] at q
  simp only [imagePt,Function.comp_apply,base,Fin.val_zero,Nat.cast_zero,mul_zero]
    at x y o u V
  exact q ((tst _).mp x) ((tst _).mp y) (le_of_not_gt (mt (tst _).mpr o))
    (le_of_not_gt (mt (tst _).mpr u)) (le_of_not_gt (mt (tst _).mpr V))

end
end EpsNets3D.Transversals.Bands
